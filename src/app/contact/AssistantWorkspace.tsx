"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowUpRight, BriefcaseBusiness, Check, Code2, FolderOpen, Mail,
  Layers, RotateCcw, Sparkles, UserRound,
} from "lucide-react";
import { AssistantAvatar } from "@/components/chatbot/AssistantAvatar";
import { ChatInput } from "@/components/chatbot/ChatInput";
import { ChatMessages } from "@/components/chatbot/ChatMessages";
import { ContactStepComposer } from "@/components/chatbot/ContactFlowControls";
import { usePortfolioChat } from "@/components/chatbot/chat-context";
import { ChannelIcon } from "@/components/sections/Contact/ContactLinks";
import { CHATBOT_IDENTITY, PORTFOLIO_QUESTIONS } from "@/data/chatbot-knowledge";
import { CONTACT_CHANNELS } from "@/data/contact";
import "./workspace.css";

const icons = [FolderOpen, Layers, Code2, UserRound, BriefcaseBusiness, Mail];
const subscribe = () => () => {};

function Welcome() {
  const { sendMessage } = usePortfolioChat();
  return (
    <div className="flex min-h-full flex-col items-center justify-center text-center">
      <div className="guide-mark" aria-hidden="true">
        <Sparkles size={30} strokeWidth={1.7} />
      </div>
      <h2 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">
        Hey there! <span className="text-accent-secondary">Welcome to my portfolio.</span>
      </h2>
      <p className="mt-3 max-w-[53ch] text-sm leading-relaxed text-text-secondary sm:text-[15px]">
        I&apos;m Richie&apos;s virtual assistant. I can help you explore his projects, technical skills, services, and background.
      </p>
      <p className="mt-5 mb-4 text-sm font-medium">What would you like to know?</p>
      <div role="group" aria-label="Suggested questions" className="grid w-full max-w-[740px] gap-2 sm:grid-cols-2 sm:gap-3">
        {PORTFOLIO_QUESTIONS.map((question, index) => {
          const Icon = icons[index];
          return (
            <button key={question} type="button" onClick={() => sendMessage(question)}
              className="guide-question group flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-border bg-surface px-3 py-2 text-left text-[13px] font-medium transition-colors hover:border-border-accent hover:bg-surface-elevated focus-ring sm:min-h-15 sm:px-4">
              <Icon size={18} className="shrink-0 text-accent-secondary" aria-hidden />
              {question}
              <ArrowUpRight size={15} className="ml-auto shrink-0 text-text-muted group-hover:text-accent-secondary" aria-hidden />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function AssistantWorkspace() {
  const {
    messages, isTyping, contactStep, sendMessage, clearConversation, closeChat,
    isOpen, isSubmittingInquiry, isSubmittingAppointmentAction, isLoadingAvailability,
  } = usePortfolioChat();
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const [draftKey, setDraftKey] = useState(0);
  const main = useRef<HTMLElement>(null);
  const submitting = isSubmittingInquiry || isSubmittingAppointmentAction || isLoadingAvailability;
  const ready = hydrated && !isTyping && !submitting && contactStep === "idle";

  useEffect(() => {
    if (isOpen) closeChat();
  }, [isOpen, closeChat]);

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    function resize() {
      if (viewport?.scale === 1) {
        main.current?.style.setProperty("--visible-height", viewport.height + "px");
      }
    }
    resize();
    viewport.addEventListener("resize", resize);
    return () => viewport.removeEventListener("resize", resize);
  }, []);

  return (
    <main id="main-content" ref={main} tabIndex={-1} className="guide-page">
      <section id="portfolio-assistant-window" tabIndex={-1} aria-labelledby="guide-name" className="guide-chat">
        <header className="flex shrink-0 items-center gap-3 border-b border-border px-4 py-3 sm:px-6">
          <div className="relative flex">
            <AssistantAvatar decorative />
            {ready && (
              <span role="img" aria-label="Ready" className="absolute right-0 bottom-0 grid size-4 place-items-center rounded-full border-2 border-bg-secondary bg-action text-on-accent">
                <Check size={9} strokeWidth={3} aria-hidden="true" />
              </span>
            )}
          </div>
          <div>
            <h1 id="guide-name" className="text-sm font-semibold">{CHATBOT_IDENTITY.name}</h1>
            <p className="mt-0.5 text-xs text-text-muted">Portfolio Guide · Rule-based</p>
          </div>
          <button type="button" aria-label="Clear conversation" title="Clear conversation"
            disabled={!hydrated || submitting}
            onClick={() => { clearConversation(); setDraftKey(key => key + 1); }}
            className="ml-auto flex size-10 cursor-pointer items-center justify-center gap-2 rounded-lg text-xs font-medium text-text-secondary hover:bg-surface-elevated focus-ring disabled:opacity-50 sm:w-auto sm:px-3">
            <RotateCcw size={16} aria-hidden />
            <span className="hidden sm:inline">Clear conversation</span>
          </button>
        </header>
        <ChatMessages messages={messages} isTyping={isTyping} onSelectQuestion={sendMessage} welcome={<Welcome />} />
        <div className="guide-composer">
          {contactStep === "idle" ?
            <ChatInput key={draftKey} onSend={sendMessage} busy={isTyping} disabled={!hydrated} /> :
            <ContactStepComposer />}
          <nav aria-label="Contact Richie directly" className="flex items-center justify-center gap-1 text-xs text-text-muted sm:gap-3">
            <span>Reach Richie directly</span>
            {CONTACT_CHANNELS.map(channel => (
              <a key={channel.platform} href={channel.href} aria-label={channel.ariaLabel}
                title={channel.label} target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                className="flex size-10 items-center justify-center gap-1.5 rounded-lg text-text-secondary hover:text-accent-secondary focus-ring sm:w-auto sm:px-2">
                <ChannelIcon platform={channel.platform} />
                <span className="hidden sm:inline">{channel.platform === "gmail" ? "Email" : channel.label}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>
    </main>
  );
}
