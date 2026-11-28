import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ChatProvider } from "@/components/chatbot/chat-context";
import { PortfolioAssistant } from "@/components/chatbot/PortfolioAssistant";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/site-header";
import { MotionProvider } from "@/components/providers/motion-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { siteConfig } from "@/data/site";
import { THEME_BACKGROUND_COLORS, getThemeInitScript } from "@/lib/theme";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_BACKGROUND_COLORS.light },
    { media: "(prefers-color-scheme: dark)", color: THEME_BACKGROUND_COLORS.dark },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={plusJakartaSans.variable}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: getThemeInitScript() }}
        />
      </head>
      <body className="flex min-h-dvh flex-col bg-bg font-sans text-text-primary antialiased">
        <ThemeProvider>
          <MotionProvider>
            <ChatProvider>
              <SiteHeader />
              <div className="flex flex-1 flex-col">{children}</div>
              <Footer />
              <PortfolioAssistant />
            </ChatProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
