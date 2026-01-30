import { MessageComposer } from "@/components/chat/message-composer";
import { MessageList } from "@/components/chat/message-list";
import { Label } from "@/components/ui/typography";
import type { Message } from "@/types/chat";
import { IconHash } from "@tabler/icons-react";

type ChatProps = {
  messages: Message[];
  channelName: string;
};

const Chat = ({ messages, channelName }: ChatProps) => {
  return (
    <div className="flex h-96 flex-col">
      <ChatHeader channelName={channelName} />
      <div className="h-[50vh] overflow-y-auto">
        <MessageList messages={messages} />
      </div>
      <MessageComposer channelName={channelName} />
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
