import DocsLayoutWrapper from "@/components/docs/docs-layout-wrapper";
import SectionHeader from "@/components/docs/section-header";
import type { Metadata } from "next";
import { OverviewSection } from "./components/overview";
import { GettingStartedSection } from "./components/getting-started";
import { ConfigurationTabsSection } from "./components/configuration-tabs";
import { BestPracticesSection } from "./components/best-practices";
import { CommonUseCasesSection } from "./components/common-use-cases";
import { TroubleshootingSection } from "./components/troubleshooting";
import { QuickReferenceSection } from "./components/quick-reference";
import { buildOpenGraph, jsonLdStringify } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-url";
import {
  PRODUCT_TUTORIAL_VIDEO,
  videoObjectSchema,
} from "@/lib/videos";
import VideoEmbed from "@/components/video-embed";

const title = "AI Voice Agent Configuration Guide";
const description =
  "Set up Fusion Calling AI phone agents: configuration tabs, best practices, use cases, and troubleshooting for voice AI teams.";

export const metadata: Metadata = {
  title,
  description,
  ...buildOpenGraph({ title, description, path: "/docs/agent-configuration" }),
};

const navItems = [
  { id: "what-is-agent", label: "What is an Agent?" },
  { id: "creating-first-agent", label: "Creating Your First Agent" },
  { id: "configuration-tabs", label: "Agent Configuration Tabs" },
  { id: "best-practices", label: "Best Practices" },
  { id: "common-use-cases", label: "Common Use Cases" },
  { id: "troubleshooting", label: "Troubleshooting" },
  { id: "quick-reference", label: "Quick Reference" },
];

const breadcrumbs = [
  { label: "Documentation", href: "/docs" },
  { label: "Agent Configuration" },
];

export default function AgentConfigurationPage() {
  return (
    <>
      <script
        id="agent-config-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdStringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: `${SITE_URL}/`,
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Documentation",
                    item: `${SITE_URL}/docs`,
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: "Agent Configuration",
                    item: `${SITE_URL}/docs/agent-configuration`,
                  },
                ],
              },
              {
                "@type": "HowTo",
                "@id": `${SITE_URL}/docs/agent-configuration#howto`,
                name: "How to Configure AI Phone Agents",
                description:
                  "Complete guide to creating and configuring AI phone agents: agent setup, configuration tabs, best practices, common use cases, and troubleshooting.",
                step: [
                  {
                    "@type": "HowToStep",
                    name: "Create Your First Agent",
                    text: "Navigate to the Agents section and click 'Create New Agent' to start the configuration process.",
                  },
                  {
                    "@type": "HowToStep",
                    name: "Configure Agent Settings",
                    text: "Set up agent name, description, voice, and behavior in the configuration tabs.",
                  },
                  {
                    "@type": "HowToStep",
                    name: "Define Call Flow",
                    text: "Create the conversation flow and script for your AI agent using natural language.",
                  },
                  {
                    "@type": "HowToStep",
                    name: "Test Your Agent",
                    text: "Test your agent with sample calls to ensure it behaves as expected.",
                  },
                  {
                    "@type": "HowToStep",
                    name: "Deploy and Optimize",
                    text: "Deploy your agent and monitor performance, making adjustments as needed.",
                  },
                ],
              },
              {
                "@type": "WebPage",
                "@id": `${SITE_URL}/docs/agent-configuration#webpage`,
                url: `${SITE_URL}/docs/agent-configuration`,
                name: "Agent Configuration Guide",
                description:
                  "Complete guide to creating and configuring AI phone agents: agent setup, configuration tabs, best practices, common use cases, and troubleshooting.",
                inLanguage: "en-US",
                isPartOf: {
                  "@id": `${SITE_URL}/#website`,
                },
                about: {
                  "@id": `${SITE_URL}/#service`,
                },
              },
              videoObjectSchema(
                PRODUCT_TUTORIAL_VIDEO,
                "/docs/agent-configuration"
              ),
            ],
          }),
        }}
      />
      <DocsLayoutWrapper
        navItems={navItems}
        breadcrumbs={breadcrumbs}
        sectionTitle="Agent Configuration"
        sectionHref="/docs/agent-configuration"
      >
        <SectionHeader
              title="Agent Configuration Guide"
              description="A complete guide to creating and configuring AI phone agents in your application. Learn how to set up agents, configure their behavior, and optimize them for your specific use cases."
              difficulty="beginner"
              readingTime={10}
              steps={navItems.length}
            />

            {/* Video walkthrough — covers setup, configuration, and testing */}
            <div className="mb-12 md:mb-14">
              <VideoEmbed
                videoId={PRODUCT_TUTORIAL_VIDEO.id}
                title={PRODUCT_TUTORIAL_VIDEO.title}
                duration="11 min"
              />
              <p className="mt-3 text-center text-xs sm:text-sm text-gray-500">
                Watch the full walkthrough, or follow the written guide below.
              </p>
            </div>

            {/* Sections */}
            <OverviewSection />
            <GettingStartedSection />
            <ConfigurationTabsSection />
            <BestPracticesSection />
            <CommonUseCasesSection />
            <TroubleshootingSection />
            <QuickReferenceSection />
      </DocsLayoutWrapper>
    </>
  );
}
