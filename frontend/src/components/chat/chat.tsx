"use client";

import { MessageComposer } from "@/components/chat/message-composer";
import { MessageList } from "@/components/chat/message-list";
import { Label } from "@/components/ui/typography";
import { useDirectMessages } from "@/hooks/messages/use-direct-messages";
import { IconHash } from "@tabler/icons-react";

type ChatProps = {
  channelName: string;
  roomId: string;
};

const Chat = ({ channelName, roomId }: ChatProps) => {
  const { messages, sendMessage } = useDirectMessages(roomId);

  return (
    <div className="flex w-full flex-col">
      <ChatHeader channelName={channelName} />
      <div className="h-full overflow-y-auto">
        <MessageList messages={messages} />
      </div>
      <MessageComposer channelName={channelName} onSend={sendMessage} />
    </div>
  );
};

type ChatHeaderProps = {
  channelName: string;
};

const ChatHeader = ({ channelName }: ChatHeaderProps) => {
  return (
    <div className="flex items-center gap-2">
      <IconHash size={20} />
      <Label.Md>{channelName}</Label.Md>
    </div>
  );
};

export { Chat };
