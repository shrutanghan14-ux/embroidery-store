import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Embroidery Co. — Premium T-Shirts",
  description: "Modern embroidered T-shirts with custom designs.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-dvh bg-white text-black antialiased dark:bg-black dark:text-white">
        {/* Navbar har page ke top me */}
        <Navbar />
        {children}
      </body>
    </html>
  );
}
