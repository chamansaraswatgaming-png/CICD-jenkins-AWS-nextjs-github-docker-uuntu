import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jenkins Lite | Next.js Deployment",
  description: "A lightweight Next.js static site deployed with Jenkins and Nginx."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
