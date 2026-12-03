import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ET Sharing Client",
  description: "ET Sharing application with internationalization",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}