"use client";

import { AvatarStatus } from "@/components/avatar-status";
import { CreateServerDialog } from "@/components/create-server-dialog";
import { InviteFriendDialog } from "@/components/invite-friends-dialog";
import { LanguageSwitcher } from "@/components/language-switcher";
import { MessageItem } from "@/components/message-item";
import { ServerRail } from "@/components/server-rail";
import { ServersList } from "@/components/servers-list";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Body, Title } from "@/components/ui/typography";
import { useTranslations } from "next-intl";

export default function Page() {
  // Using translations with namespace
  const t = useTranslations("demo");
  const tCommon = useTranslations("common");

  return (
    <div className="mx-auto mb-32 flex max-w-6xl flex-col gap-12">
      {/* Language Switcher Demo */}
      <div className="flex items-center justify-between">
        <div>
          <Title.Lg className="mb-2">{t("title")}</Title.Lg>
          <Body.Md className="text-muted-foreground">{t("subtitle")}</Body.Md>
        </div>
        <LanguageSwitcher />
      </div>

      <Select>
        <SelectTrigger>
          <SelectValue placeholder={t("selectPlaceholder")} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="1">{t("server.server", { number: 1 })}</SelectItem>
          <SelectItem value="2">{t("server.server", { number: 2 })}</SelectItem>
          <SelectItem value="3">{t("server.server", { number: 3 })}</SelectItem>
        </SelectContent>
      </Select>

      <Input placeholder={t("inputPlaceholder")} />
      {/* buttons - showing translation usage */}
      <div className="flex gap-2">
        <Button size={"xs"} variant="default">
          {t("buttons.default")}
        </Button>
        <Button size={"xs"} variant="destructive">
          {t("buttons.destructive")}
        </Button>
        <Button size={"xs"} variant="ghost">
          {t("buttons.ghost")}
        </Button>
        <Button size={"xs"} variant="secondary">
          {t("buttons.secondary")}
        </Button>
      </div>

      {/* Common translations demo */}
      <div className="flex gap-2">
        <Button size="xs" variant="outline">
          {tCommon("save")}
        </Button>
        <Button size="xs" variant="outline">
          {tCommon("cancel")}
        </Button>
        <Button size="xs" variant="outline">
          {tCommon("edit")}
        </Button>
      </div>

      <AvatarStatus
        username={"facoleur"}
        status={"offline"}
        avatar={"https://github.com/shadcn.png"}
      />

      {/* messages - with translated content */}
      <div>
        <MessageItem
          author={"Facoleur"}
          authorAvatarUrl={"https://github.com/shadcn.png"}
          content={t("message.content")}
          showAuthor={true}
          createdAt={new Date()}
        />
        <MessageItem
          author={"Facoleur"}
          authorAvatarUrl={"https://github.com/shadcn.png"}
          content={t("message.content")}
          showAuthor={false}
          createdAt={new Date()}
        />
      </div>

      {/* server rail - with translated server names */}
      <div className="w-56">
        <ServerRail
          servers={[
            {
              serverName: t("server.server", { number: 1 }),
              onlineCount: 10,
              logoUrl: "https://github.com/shadcn.png",
            },
            {
              serverName: t("server.server", { number: 2 }),
              onlineCount: 20,
            },
            {
              serverName: t("server.server", { number: 3 }),
              onlineCount: 30,
            },
          ]}
        />
      </div>
      <CreateServerDialog />
      <InviteFriendDialog />

      <ServersList />
    </div>
  );
}
