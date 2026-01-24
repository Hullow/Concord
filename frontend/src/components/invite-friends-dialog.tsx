"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const friends = [
  {
    id: 1,
    name: "John Doe",
    username: "john.doe",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: 2,
    name: "Jane Doe",
    username: "jane.doe",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: 1,
    name: "John Doe",
    username: "john.doe",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: 2,
    name: "Jane Doe",
    username: "jane.doe",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: 1,
    name: "John Doe",
    username: "john.doe",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: 2,
    name: "Jane Doe",
    username: "jane.doe",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: 1,
    name: "John Doe",
    username: "john.doe",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: 2,
    name: "Jane Doe",
    username: "jane.doe",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: 1,
    name: "John Doe",
    username: "john.doe",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: 2,
    name: "Jane Doe",
    username: "jane.doe",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: 1,
    name: "John Doe",
    username: "john.doe",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: 2,
    name: "Jane Doe",
    username: "jane.doe",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: 1,
    name: "John Doe",
    username: "john.doe",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: 2,
    name: "Jane Doe",
    username: "jane.doe",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: 1,
    name: "John Doe",
    username: "john.doe",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: 2,
    name: "Jane Doe",
    username: "jane.doe",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: 1,
    name: "John Doe",
    username: "john.doe",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: 2,
    name: "Jane Doe",
    username: "jane.doe",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: 1,
    name: "John Doe",
    username: "john.doe",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: 2,
    name: "Jane Doe",
    username: "jane.doe",
    avatar: "https://github.com/shadcn.png",
  },
];

export const InviteFriendDialog = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Invite friends</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Invite friends</DialogTitle>
        </DialogHeader>

        <div className="no-scrollbar -mx-4 flex max-h-[50vh] flex-col gap-4 overflow-y-auto px-4">
          {friends.map((friend) => (
            <div key={friend.id} className="flex flex-row items-center gap-2">
              <Avatar>
                <AvatarImage src={friend.avatar} alt={friend.name} />
                <AvatarFallback>{friend.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex w-full flex-col gap-[-10px] leading-none">
                <span className="text-sm">{friend.name}</span>
                <span className="text-xs">{friend.username}</span>
              </div>
              <Button variant="ghost" size={"sm"}>
                Invite
              </Button>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};
