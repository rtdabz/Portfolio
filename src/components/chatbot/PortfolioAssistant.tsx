"use client";

import { ChatLauncher } from "@/components/chatbot/ChatLauncher";
import { ChatWindow } from "@/components/chatbot/ChatWindow";

export function PortfolioAssistant() {
  return (
    <>
      <ChatWindow />
      <ChatLauncher />
    </>
  );
}
