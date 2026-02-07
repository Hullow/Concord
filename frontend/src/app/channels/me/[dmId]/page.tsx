import { Chat } from "@/components/chat/chat";

export default async function Page({
  params,
}: PageProps<"/channels/me/[dmId]">) {
  const { dmId } = await params;

  return (
    <div className="flex w-full flex-1">
      <div className="flex w-full flex-1">
        <Chat channelName={"dm with " + dmId} roomId={dmId} />
      </div>
    </div>
  );
}
