"use client";

import { mockServer } from "@/app/mockdata";
import { Chat } from "@/components/chat/chat";
import { ServerMemberList } from "@/components/server-member-list";
import { useChannelMessages } from "@/hooks/messages/use-channel-messages";
import { notFound, useParams } from "next/navigation";

export default function ChannelPage() {
  const params = useParams();

  const textChannelId = params.textChannelId as string;

  // In real app: fetch server and channel data
  // const server = await getServer(serverId);
  const server = mockServer; // Temporary mock

  const channel = server.textChannels.find((c) => c.id === textChannelId);

  if (!channel) {
    notFound();
  }

  return (
    <div className="flex w-full flex-1">
      <div className="flex w-full flex-1">
        <Chat
          channelName={channel.name}
          roomId={`channel:${textChannelId}`}
          useMessages={useChannelMessages}
        />
      </div>

      <div className="w-60">
        <ServerMemberList members={server.members} />
      </div>
    </div>
  );
}
