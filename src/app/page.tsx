import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/landing-page";

export const metadata: Metadata = {
  title: "PartnerFlow AI — Creator Partnership CRM for Growth Teams",
  description:
    "AI-powered CRM to source creators, score partnerships, run campaigns, and prove ROI — built for influencer marketing and partnerships teams.",
};

export default function HomePage() {
  return <LandingPage />;
}
