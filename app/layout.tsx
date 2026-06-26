import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { PostHogIdentify } from "./posthog-identify";
import { PostHogPageView } from "./posthog-pageview";
import { PHProvider } from "./providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "JobPilot — AI-Powered Job Search",
  description:
    "Find the right jobs, score each one against your profile, and walk into every application fully prepared.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <PHProvider>
        <body className="min-h-full flex flex-col bg-background">
          <Suspense>
            <PostHogPageView />
          </Suspense>
          <Suspense>
            <PostHogIdentify />
          </Suspense>
          {children}
        </body>
      </PHProvider>
    </html>
  );
}
