import { VAPI_AGENTS } from "./vapi-agents";

export type ValidatedDemoCall = {
  phoneNumber: string;
  name: string;
  email: string;
  agentId: string;
  selectedAgent: string;
};

const DEMO_PHONE_PATTERN = /^\+1[2-9]\d{9}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_CHARS = 100;
const MAX_EMAIL_CHARS = 254;
// Client gate mirrors the server contract — components must not re-inline limits.
export const DEMO_NAME_MAX_CHARS = MAX_NAME_CHARS;
export const DEMO_EMAIL_MAX_CHARS = MAX_EMAIL_CHARS;

export function resolveDemoAgent(key: unknown): string | undefined {
  if (typeof key !== "string" || !Object.hasOwn(VAPI_AGENTS, key)) return undefined;
  return VAPI_AGENTS[key];
}

export function isValidDemoPhone(value: unknown): boolean {
  return typeof value === "string" && DEMO_PHONE_PATTERN.test(value.trim());
}

export function validateDemoCall(body: unknown): ValidatedDemoCall | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const { phoneNumber, name, email, selectedAgent } = body as Record<string, unknown>;
  if (typeof phoneNumber !== "string" || !isValidDemoPhone(phoneNumber)) return null;
  if (typeof selectedAgent !== "string") return null;
  const agentId = resolveDemoAgent(selectedAgent);
  if (!agentId) return null;
  if (typeof name !== "string") return null;
  const trimmedName = name.trim();
  if (trimmedName.length > MAX_NAME_CHARS) return null;
  if (typeof email !== "string") return null;
  const trimmedEmail = email.trim();
  if (trimmedEmail.length > MAX_EMAIL_CHARS) return null;
  if (trimmedEmail !== "" && !EMAIL_PATTERN.test(trimmedEmail)) return null;

  return {
    phoneNumber: phoneNumber.trim(),
    name: trimmedName,
    email: trimmedEmail,
    agentId,
    selectedAgent,
  };
}
