import "@/app/globals.css";
import { mockServers } from "@/app/mockdata";
import { ServerRail } from "@/components/server-rail";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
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
      <NextIntlClientProvider>
        <body className={`${inter.variable} mx-auto w-full antialiased`}>
          <div className="flex h-screen overflow-hidden">
            <ServerRail servers={mockServers} />
            {children}
          </div>
        </body>
      </NextIntlClientProvider>
    </html>
  );
}
