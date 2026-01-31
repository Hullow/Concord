"use client";

import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { useRef } from "react";

type MessageComposerProps = {
  channelName: string;
};

export const MessageComposer = ({ channelName }: MessageComposerProps) => {
  const t = useTranslations("chat");
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div
      className="flex items-center w-full justify-between gap-2 border"
      onClick={() => inputRef.current?.focus()}
    >
      <input
        ref={inputRef}
        type="text"
        placeholder={t("messagePlaceholder", { channelName })}
        className="h-full w-full pl-2"
      />
      <Button>{t("sendMessage")}</Button>
    </div>
  );
};
