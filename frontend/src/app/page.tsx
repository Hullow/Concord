import { AvatarStatus } from "@/components/avatar-status";
import { CreateServerDialog } from "@/components/create-server-dialog";
import { InviteFriendDialog } from "@/components/invite-friends-dialog";
import { MessageItem } from "@/components/message-item";
import { ServerRail } from "@/components/server-rail";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Page() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-12">
      <Input placeholder="This is an input placeholder" />
      {/* buttons */}
      <div>
        <Button size={"xs"} variant="default">
          Click this
        </Button>
        <Button size={"xs"} variant="destructive">
          Click this
        </Button>
        <Button size={"xs"} variant="ghost">
          Click this
        </Button>
        <Button size={"xs"} variant="secondary">
          Click this
        </Button>
      </div>

      <AvatarStatus
        username={"facoleur"}
        status={"offline"}
        avatar={"https://github.com/shadcn.png"}
      />

      {/* messages */}
      <div>
        <MessageItem
          author={"Facoleur"}
          authorAvatarUrl={"https://github.com/shadcn.png"}
          content="This is my first message This is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first message"
          showAuthor={true}
          createdAt={new Date()}
        />
        <MessageItem
          author={"Facoleur"}
          authorAvatarUrl={"https://github.com/shadcn.png"}
          content="This is my first message This is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first messageThis is my first message"
          showAuthor={false}
          createdAt={new Date()}
        />
      </div>

      {/* server rail */}
      <div className="w-56">
        <ServerRail
          servers={[
            {
              serverName: "Server 1",
              onlineCount: 10,
              logoUrl: "https://github.com/shadcn.png",
            },
            { serverName: "Server 2", onlineCount: 20 },
            { serverName: "Server 3", onlineCount: 30 },
          ]}
        />
        <CreateServerDialog />
        <InviteFriendDialog />
      </div>
    </div>
  );
}
