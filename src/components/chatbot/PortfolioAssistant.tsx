"use client";

import { Suspense, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { ChatLauncher } from "@/components/chatbot/ChatLauncher";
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
      className="fixed inset-2 z-[60] flex flex-col items-center justify-center gap-4 rounded-2xl border border-border-accent/40 bg-bg-secondary p-6 sm:inset-auto sm:right-6 sm:bottom-24 sm:h-[min(580px,calc(100dvh-7.5rem))] sm:w-[min(420px,calc(100vw-3rem))] print:hidden"
    >
      <p role="status" className="text-sm text-text-secondary">Opening assistant...</p>
      <button type="button" onClick={closeChat} className="rounded-lg border border-border px-4 py-2 text-sm focus-ring">
        Close Richie&apos;s Assistant
      </button>
    </section>
  );
}

const ChatWindow = dynamic(
  () => import("./ChatWindow").then((module) => module.ChatWindow),
  { loading: ChatLoading },
);

export function PortfolioAssistant() {
  const { hasOpened } = usePortfolioChat();
  return (
    <>
      <Suspense fallback={null}>
        <AppointmentDeepLinkHandler />
      </Suspense>
      {hasOpened && <ChatWindow />}
      <ChatLauncher />
    </>
  );
}
