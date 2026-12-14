import type { Metadata } from "next";
import { body, bebas } from "@/lib/loaded-fonts";
import "./globals.css";

const siteName = process.env.SITE_NAME || "Mill List";

export const metadata: Metadata = {
  title: {
    default: siteName,
    template: `%s · ${siteName}`,
  },
  description: "A private data room for film financing and production materials.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${bebas.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
