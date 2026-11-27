import type { Metadata } from "next";
import { ResumeView } from "@/components/sections/Resume/ResumeView";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Sample resume for Richie Tampoy Dadubo — Information Technology Student and Web Developer.",
};

export default function ResumePage() {
  return (
    <main className="flex flex-1 flex-col bg-bg print:bg-white">
      <ResumeView />
    </main>
  );
}
