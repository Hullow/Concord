"use client";

import {
  mockFriendProfile,
  mockMessages,
  mockServer,
  mockServerMembers,
  mockServers,
  mockVoiceParticipants,
} from "@/app/mockdata";
import { AvatarStatus } from "@/components/avatar-status";
import { Chat } from "@/components/chat/chat";
import { CreateChannelDialog } from "@/components/create-channel";
import { DeleteServerDialog } from "@/components/delete-server-dialog";
import { FriendProfileDialog } from "@/components/friend-profile-dialog";
import { InviteFriendDialog } from "@/components/invite-friends-dialog";
import { LanguageSwitcher } from "@/components/language-switcher";
import { LeaveServerDialog } from "@/components/leave-server-dialog";
import { ServerMemberList } from "@/components/server-member-list";
import { ServerRail } from "@/components/server-rail";
import { ServerSidebar } from "@/components/server-sidebar";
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
import { UserControlPanel } from "@/components/user-control-panel";
import { VoiceChannelPanel } from "@/components/voice-channel-panel";
import { useTranslations } from "next-intl";

export default function Page() {
  // Using translations with namespace
  const t = useTranslations("demo");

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

      <AvatarStatus
        username={"facoleur"}
        status={"offline"}
        avatar={"https://github.com/shadcn.png"}
      />

      {/* messages */}
      {/* <div>
        {mockMessages.map((message, index) => (
          <MessageItem key={index} {...message} />
        ))}
      </div> */}

      {/* server rail */}
      <div className="w-56">
        <ServerRail servers={mockServers} />
      </div>
      <InviteFriendDialog />

      <ServersList />

      <ServerSidebar server={mockServer} />

      <UserControlPanel
        isMicrophoneMuted={false}
        isHeadphonesMuted={false}
        isInVoiceChannel={true}
      />

      <ServerMemberList members={mockServerMembers} />

      <Chat
        messages={mockMessages}
        channelName={mockServer.textChannels[0].name}
      />

      <LeaveServerDialog serverName={mockServer.serverName} />
      <DeleteServerDialog serverName={mockServer.serverName} />
      <CreateChannelDialog />

      <VoiceChannelPanel participants={mockVoiceParticipants} />

      <FriendProfileDialog friend={mockFriendProfile}>
        <Button variant="outline">{t("viewProfile")}</Button>
      </FriendProfileDialog>
    </div>
  );
}
