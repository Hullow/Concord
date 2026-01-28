import "@/app/globals.css";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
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
  const messages = await getMessages();

  return (
    <html lang={locale} className={inter.variable}>
      <NextIntlClientProvider messages={messages}>
        <body className={`${inter.variable} mx-auto mt-12 w-full antialiased`}>
          {children}
        </body>
      </NextIntlClientProvider>
    </html>
  );
}
