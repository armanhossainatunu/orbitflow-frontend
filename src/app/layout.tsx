import type { Metadata } from "next";
import { Inter, Source_Code_Pro, Geist } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
  weight: ["500"],
});

export const metadata: Metadata = {
  title: "OrbitFlow",
  description:
    "Multi-tenant project management and client collaboration platform.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        inter.variable,
        sourceCodePro.variable,
        "font-sans",
        geist.variable,
      )}
    >
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
