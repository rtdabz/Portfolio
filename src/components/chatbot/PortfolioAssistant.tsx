"use client";

import { Suspense, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { ChatIdentitySkeleton, ComposerSkeleton } from "./ChatSkeleton";
import { CHAT_TOPICS, APPOINTMENT_SCHEDULING } from "@/data/chatbot-knowledge";
import { Skeleton, SkeletonLine as Line } from "@/components/ui/Skeleton";
import { ChatLauncher } from "./ChatLauncher";
import { usePathname, useSearchParams } from "next/navigation";
import { usePortfolioChat } from "@/components/chatbot/chat-context";

function AppointmentDeepLinkHandler() {
  const searchParams = useSearchParams();
  const { openAppointmentFromToken } = usePortfolioChat();
  const handledTokenRef = useRef<string | null>(null);

  useEffect(() => {
    const token = searchParams.get("appointment")?.trim();
    if (!token || handledTokenRef.current === token) {
      return;
    }
    handledTokenRef.current = token;
    void openAppointmentFromToken(token);
  }, [openAppointmentFromToken, searchParams]);

  return null;
}

function ChatLoading() {
  const { isOpen, closeChat } = usePortfolioChat();
  if (!isOpen) return null;

  return (
    <section
      id="portfolio-assistant-window"
      aria-label="Richie's Assistant chat"
      aria-busy="true"
      className="fixed inset-2 z-[60] flex flex-col overflow-hidden rounded-[20px] border border-border bg-bg-secondary sm:inset-auto sm:right-6 sm:bottom-24 sm:h-[min(580px,calc(100dvh-7.5rem))] sm:w-[min(420px,calc(100vw-3rem))] print:hidden"
    >
      <span role="status" className="sr-only">
        Loading assistant
      </span>
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3.5">
        <ChatIdentitySkeleton />
        <button
          type="button"
          onClick={closeChat}
          className="rounded-lg border border-border px-3 py-2 text-sm focus-ring"
        >
          Close
        </button>
      </header>
      <div
        aria-hidden="true"
        className="min-h-0 flex-1 overflow-hidden px-4 py-5 sm:px-5"
      >
        <div className="flex min-h-full flex-col justify-center gap-6">
          <div>
            <Skeleton className="h-7 w-3/4" />
            <Skeleton className="mt-2 h-5 w-5/6" />
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {CHAT_TOPICS.map(({ id, label }) => (
              <div
                key={id}
                className="flex min-h-14 items-center gap-2 rounded-xl border border-border bg-surface px-2.5 py-3 text-xs font-medium sm:gap-3 sm:px-4 sm:text-sm"
              >
                <Skeleton className="size-4 shrink-0" />
                <span>
                  <Line>{label}</Line>
                </span>
              </div>
            ))}
          </div>
          {APPOINTMENT_SCHEDULING.enabled && <Skeleton className="h-5 w-44" />}
        </div>
      </div>
      <ComposerSkeleton />
    </section>
  );
}

const ChatWindow = dynamic(
  () => import("./ChatWindow").then((module) => module.ChatWindow),
  { loading: ChatLoading },
);

export function PortfolioAssistant() {
  const embedded = usePathname() === "/contact";
  const { hasOpened } = usePortfolioChat();
  return (
    <>
      <Suspense fallback={null}>
        <AppointmentDeepLinkHandler />
      </Suspense>
      {!embedded && (
        <>
          {hasOpened && <ChatWindow />}
          <ChatLauncher />
        </>
      )}
    </>
  );
}
