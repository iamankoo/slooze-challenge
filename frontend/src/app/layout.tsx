import type { Metadata } from "next";
import { ApolloWrapper } from "../lib/apollo-wrapper";
import { Toaster } from 'sonner';
import "./globals.css";

export const metadata: Metadata = {
  title: "Slooze SaaS Platform",
  description: "Premium Food Ordering Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <ApolloWrapper>
          {children}
          <Toaster theme="dark" position="top-right" richColors />
        </ApolloWrapper>
      </body>
    </html>
  );
}
