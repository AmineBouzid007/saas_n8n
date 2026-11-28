import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/source-serif-4";
import "@fontsource-variable/source-serif-4/wght-italic.css";
import "./globals.css";
import { MotionProvider } from "@/components/motion/providers";

export const metadata: Metadata = {
  title: { default: "Startilo — Clarity before every campaign", template: "%s · Startilo" },
  description:
    "Turn product information into structured advertising strategies with AI that helps you think, not think for you.",
};

export const viewport: Viewport = {
  themeColor: "#FBF9F6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
