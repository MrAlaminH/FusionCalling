import { NextResponse } from "next/server";
import { VAPI_PHONE_NUMBER_ID } from "@/lib/vapi-agents";
import { validateDemoCall } from "@/lib/demo-call-validation";

const VAPI_API_URL = "https://api.vapi.ai/call";
const DEMO_MAX_DURATION_SECONDS = 300;
const VAPI_TIMEOUT_MS = 10_000;

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as unknown;
  const validated = validateDemoCall(body);
  const apiKey = process.env.VAPI_API_KEY;

  if (!validated) {
    return NextResponse.json({ error: "Invalid demo call request" }, { status: 400 });
  }
  if (!apiKey) {
    console.error("[demo-call] VAPI_API_KEY is not configured");
    return NextResponse.json({ error: "Calling is not configured" }, { status: 500 });
  }

  try {
    const response = await fetch(VAPI_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        assistantId: validated.agentId,
        phoneNumberId: VAPI_PHONE_NUMBER_ID,
        customer: {
          number: validated.phoneNumber,
          name: validated.name,
          email: validated.email,
        },
        assistantOverrides: {
          // Enforce the 5-minute limit the form promises.
          maxDurationSeconds: DEMO_MAX_DURATION_SECONDS,
        },
        metadata: {
          source: "website-demo",
          agent: validated.selectedAgent,
          name: validated.name,
          email: validated.email,
        },
      }),
      signal: AbortSignal.timeout(VAPI_TIMEOUT_MS),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      // Bounded, structured excerpt — never dump the full upstream body, which
      // can echo submitted customer fields into the logs.
      const excerpt = detail.length > 200 ? `${detail.slice(0, 200)}…` : detail;
      console.error(
        `[demo-call] Vapi error ${response.status} type=${response.headers.get("content-type") ?? "?"} bytes=${detail.length}: ${excerpt}`
      );
      return NextResponse.json({ error: "Failed to start call" }, { status: 502 });
    }

    const call = (await response.json()) as { id?: string };
    console.log(`[demo-call] started ${call.id ?? "(no id)"} agent=${validated.selectedAgent}`);
    return NextResponse.json({ message: "Call started", callId: call.id });
  } catch (error) {
    console.error("[demo-call] Vapi request failed:", error);
    return NextResponse.json({ error: "Failed to start call" }, { status: 502 });
  }
}
