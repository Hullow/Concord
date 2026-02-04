import { mockMessages } from "@/app/mockdata";
import { Chat } from "@/components/chat/chat";

export default async function Page({
  params,
}: PageProps<"/channels/me/[dmId]">) {
  const { dmId } = await params;

  const messages = mockMessages;

  return (
    <div className="flex w-full flex-1">
      <div className="flex w-full flex-1">
        <Chat messages={messages} channelName={"dm with " + dmId} />
      </div>
    </div>
  );
}
