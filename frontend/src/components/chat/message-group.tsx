import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Label } from "@/components/ui/typography";
import { getusernameInitials } from "@/lib/utils";
import { Message, MessageGroup as MessageGroupType } from "@/types/chat";

type MessageGroupProps = {
  group: MessageGroupType;
};

const MessageGroup = ({ group }: MessageGroupProps) => {
  return (
    <div className="mb-3 flex gap-2">
      <Avatar>
        <AvatarImage src={group.authorAvatarUrl} />
        <AvatarFallback>{getusernameInitials(group.author)}</AvatarFallback>
      </Avatar>

      <div className="flex flex-col gap-0">
        <div className="flex flex-row items-center gap-2">
          <Label.Md>{group.author}</Label.Md>
          <Label.Sm>{group.messages[0].createdAt.toLocaleString()}</Label.Sm>
        </div>

        {group.messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}
      </div>
    </div>
  );
};

type MessageBubbleProps = {
  message: Message;
};

const MessageBubble = ({ message }: MessageBubbleProps) => {
  return <Label.Md>{message.content}</Label.Md>;
};

export { MessageGroup };
