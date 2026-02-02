// app/channels/[serverId]/[textChannelId]/page.tsx
import { mockMessages, mockServer } from "@/app/mockdata";
import { Chat } from "@/components/chat/chat";
import { ServerMemberList } from "@/components/server-member-list";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ serverId: string; textChannelId: string }>;
};

export default async function ChannelPage({ params }: Props) {
  const { serverId, textChannelId } = await params;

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
        <Chat messages={mockMessages} channelName={channel.name} />
      </div>

      <div className="w-60">
        <ServerMemberList members={server.members} />
      </div>
    </div>
  );
}
