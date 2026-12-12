import {
  PageSkeleton,
  Skeleton,
  SkeletonLine as Line,
} from "@/components/ui/Skeleton";
import {
  ChatIdentitySkeleton,
  ComposerSkeleton,
} from "@/components/chatbot/ChatSkeleton";
import { PORTFOLIO_QUESTIONS } from "@/data/chatbot-knowledge";
import { CONTACT_CHANNELS } from "@/data/contact";
import "./workspace.css";

export default function ContactSkeleton() {
  return (
    <PageSkeleton label="contact" className="guide-page">
      <section className="guide-chat">
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-6">
          <ChatIdentitySkeleton />
          <Skeleton className="size-10 shrink-0 rounded-lg sm:w-40" />
        </header>
        <div role="log" className="min-h-0 flex-1 overflow-hidden py-5">
          <div className="flex min-h-full flex-col items-center justify-center text-center">
            <div className="guide-mark skeleton" />
            <h2 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">
              <Line>Hey there! Welcome to my portfolio.</Line>
            </h2>
            <p className="mt-3 max-w-[53ch] text-sm leading-relaxed sm:text-[15px]">
              <Line>
                I&apos;m Richie&apos;s virtual assistant. I can help you explore
                his projects, technical skills, services, and background.
              </Line>
            </p>
            <p className="mt-5 mb-4 text-sm font-medium">
              <Line>What would you like to know?</Line>
            </p>
            <div className="grid w-full max-w-[740px] gap-2 sm:grid-cols-2 sm:gap-3">
              {PORTFOLIO_QUESTIONS.map((question) => (
                <div
                  key={question}
                  className="guide-question flex min-h-12 items-center gap-3 rounded-xl border border-border bg-surface px-3 py-2 text-left text-[13px] font-medium sm:min-h-15 sm:px-4"
                >
                  <Skeleton className="size-[18px] shrink-0" />
                  <span>
                    <Line>{question}</Line>
                  </span>
                  <Skeleton className="ml-auto size-[15px] shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="guide-composer">
          <ComposerSkeleton embedded />
          <nav className="flex items-center justify-center gap-1 text-xs sm:gap-3">
            <Line>Reach Richie directly</Line>
            {CONTACT_CHANNELS.map((channel) => (
              <div
                key={channel.platform}
                className="flex size-10 items-center justify-center gap-1.5 sm:w-auto sm:px-2"
              >
                <Skeleton className="size-4" />
                <span className="hidden sm:inline">
                  <Line>
                    {channel.platform === "gmail" ? "Email" : channel.label}
                  </Line>
                </span>
              </div>
            ))}
          </nav>
        </div>
      </section>
    </PageSkeleton>
  );
}
