import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QA Challenge",
  description: "QA Challenge Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, width: '100vw', height: '100vh', overflow: 'hidden' }}>
        {children}
      </body>
    </html>
  );
}

