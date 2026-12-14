import type { Metadata } from "next";
import { ResumeView } from "@/components/sections/Resume/ResumeView";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "View Richie Tampoy Dadubo’s IT projects, skills, and training. Download a standard or ATS-friendly résumé.",
};

export default function ResumePage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex flex-1 flex-col bg-bg outline-none print:min-h-screen print:bg-white print:[print-color-adjust:exact]"
    >
      <ResumeView />
    </main>
  );
}
