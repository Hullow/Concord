import "@/app/globals.css";
import ClientProviders from "@/components/client-providers";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Concord",
  description: "Discord-like application",
};

export default async function RootLayout({
  children,
  params: { locale },
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) {
  return (
    <html lang={locale} className={inter.variable}>
      <ClientProviders>
        <body className={`${inter.variable} mx-auto mt-12 w-full antialiased`}>
          {children}
        </body>
      </ClientProviders>
    </html>
  );
}
