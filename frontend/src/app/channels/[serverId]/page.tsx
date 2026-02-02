import { mockServer } from "@/app/mockdata";
import { redirect } from "next/navigation";

type Props = {
  params: Promise<{ serverId: string }>;
};

export default async function ServerPage({ params }: Props) {
  const { serverId } = await params;

  // In real app: fetch server data by serverId
  // const server = await getServer(serverId);
  const server = mockServer;

  const defaultChannel = server.textChannels[0];

  if (!defaultChannel) {
    redirect("/");
  }

  redirect(`/channels/${serverId}/${defaultChannel.id}`);
}
