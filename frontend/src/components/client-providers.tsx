"use client";

import "@/app/globals.css";
import { NextIntlClientProvider } from "next-intl";

export default function ClientProviders({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <NextIntlClientProvider locale="en" onError={() => {}}>
      {children}
    </NextIntlClientProvider>
  );
}
