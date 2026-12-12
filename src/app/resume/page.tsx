import type { Metadata } from "next";
import { ResumeView } from "@/components/sections/Resume/ResumeView";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Résumé for Richie Tampoy Dadubo, an Information Technology student and software developer.",
};

export default function ResumePage() {
  return (
    <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col bg-bg outline-none print:bg-white">
      <ResumeView />
    </main>
  );
}
