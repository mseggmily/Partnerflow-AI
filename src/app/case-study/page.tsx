import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/case-study/case-study-page";

export const metadata: Metadata = {
  title: "Case Study — PartnerFlow AI | Creator Partnership CRM",
  description:
    "How I built an AI-powered creator partnership CRM to replace spreadsheet chaos with scalable growth operations — product strategy, workflows, and business impact.",
};

export default function CaseStudyRoute() {
  return <CaseStudyPage />;
}
