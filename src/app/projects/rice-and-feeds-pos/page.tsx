import type { Metadata } from "next";
import { RiceFeedsCaseStudy } from "@/components/sections/Projects/RiceFeedsCaseStudy";
import { RICE_FEEDS_CASE_STUDY } from "@/data/rice-feeds-case-study";

export const metadata: Metadata = {
  title: `${RICE_FEEDS_CASE_STUDY.title} — Case Study`,
  description: RICE_FEEDS_CASE_STUDY.overview,
};

export default function RiceFeedsCaseStudyPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex flex-1 flex-col bg-bg outline-none"
    >
      <RiceFeedsCaseStudy />
    </main>
  );
}
