import DocsLayoutWrapper from "@/components/docs/docs-layout-wrapper";
import SectionHeader from "@/components/docs/section-header";
import type { Metadata } from "next";
import { IntroductionSection } from "./components/introduction";
import { ClientManagementSection } from "./components/client-management";
import { UserManagementSection } from "./components/user-management";
import { AICredentialsSection } from "./components/ai-credentials";
import { BrandingManagementSection } from "./components/branding-management";
import { CreditsManagementSection } from "./components/credits-management";
import { SubscriptionsManagementSection } from "./components/subscriptions-management";
import { BestPracticesSection } from "./components/best-practices";
import { CommonWorkflowsSection } from "./components/common-workflows";
import { QuickReferenceSection } from "./components/quick-reference";
import { buildOpenGraph, jsonLdStringify } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-url";
import {
  AGENCY_WHITE_LABEL_VIDEO,
  videoObjectSchema,
} from "@/lib/videos";
import VideoEmbed from "@/components/video-embed";

const title = "White-Label Admin Guide for Agencies";
const description =
  "Agency owners: manage Fusion Calling clients, AI providers, white-label branding, credits, and subscriptions in one admin.";

export const metadata: Metadata = {
  title,
  description,
  ...buildOpenGraph({ title, description, path: "/docs/admin-section" }),
};

const navItems = [
  { id: "introduction", label: "Introduction to Admin Section" },
  { id: "client-management", label: "Client Management" },
  { id: "user-management", label: "User Management" },
  { id: "ai-provider", label: "AI Provider Configuration" },
  { id: "branding", label: "Branding Management" },
  { id: "credits", label: "Credits Management" },
  { id: "subscriptions", label: "Subscriptions Management" },
  { id: "best-practices", label: "Best Practices" },
  { id: "workflows", label: "Common Workflows" },
  { id: "quick-ref", label: "Quick Reference" },
];

const breadcrumbs = [
  { label: "Documentation", href: "/docs" },
  { label: "Admin Section" },
];

export default function AdminSectionPage() {
  return (
    <>
      <script
        id="admin-section-schema"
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
                    name: "Admin Section",
                    item: `${SITE_URL}/docs/admin-section`,
                  },
                ],
              },
              {
                "@type": "HowTo",
                "@id": `${SITE_URL}/docs/admin-section#howto`,
                name: "How to Manage Fusion Calling Admin Section",
                description:
                  "Complete guide for agency owners to manage Fusion Calling: client management, user management, AI provider configuration, branding, credits, subscriptions, and best practices.",
                step: [
                  {
                    "@type": "HowToStep",
                    name: "Manage Clients",
                    text: "Add, edit, and manage client accounts from the admin dashboard.",
                  },
                  {
                    "@type": "HowToStep",
                    name: "Configure Users",
                    text: "Create and manage user accounts with appropriate permissions.",
                  },
                  {
                    "@type": "HowToStep",
                    name: "Set Up AI Providers",
                    text: "Configure AI credentials for Retell, Vapi, or other voice providers.",
                  },
                  {
                    "@type": "HowToStep",
                    name: "Customize Branding",
                    text: "Apply your agency's branding to the platform.",
                  },
                  {
                    "@type": "HowToStep",
                    name: "Manage Credits and Subscriptions",
                    text: "Monitor and allocate credits, and manage subscription plans.",
                  },
                ],
              },
              {
                "@type": "WebPage",
                "@id": `${SITE_URL}/docs/admin-section#webpage`,
                url: `${SITE_URL}/docs/admin-section`,
                name: "Admin Section Guide",
                description:
                  "Complete guide for agency owners to manage Fusion Calling: client management, user management, AI provider configuration, branding, credits, subscriptions, and best practices.",
                inLanguage: "en-US",
                isPartOf: {
                  "@id": `${SITE_URL}/#website`,
                },
                about: {
                  "@id": `${SITE_URL}/#service`,
                },
              },
              videoObjectSchema(AGENCY_WHITE_LABEL_VIDEO, "/docs/admin-section"),
            ],
          }),
        }}
      />
      <DocsLayoutWrapper
        navItems={navItems}
        breadcrumbs={breadcrumbs}
        sectionTitle="Admin Section"
        sectionHref="/docs/admin-section"
      >
        <SectionHeader
              title="Admin Section Guide"
              description="A complete guide for agency owners to manage their Fusion Calling platform. Learn how to navigate the admin section, manage clients, configure AI providers, handle subscriptions, and more."
              difficulty="beginner"
              readingTime={12}
              steps={navItems.length}
            />

            {/* Video walkthrough — the white-label portal this guide covers */}
            <div className="mb-12 md:mb-14">
              <VideoEmbed
                videoId={AGENCY_WHITE_LABEL_VIDEO.id}
                title={AGENCY_WHITE_LABEL_VIDEO.title}
                duration="2 min"
              />
              <p className="mt-3 text-center text-xs sm:text-sm text-gray-500">
                Prefer video? Watch the white-label portal walkthrough before
                diving in.
              </p>
            </div>

            {/* Sections */}
            <IntroductionSection />
            <ClientManagementSection />
            <UserManagementSection />
            <AICredentialsSection />
            <BrandingManagementSection />
            <CreditsManagementSection />
            <SubscriptionsManagementSection />
            <BestPracticesSection />
            <CommonWorkflowsSection />
            <QuickReferenceSection />
      </DocsLayoutWrapper>
    </>
  );
}
