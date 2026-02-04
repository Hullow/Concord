import { UserStatus } from "@/types/user";

export type Friend = {
  id: string;
  displayName: string;
  username: string;
  avatarUrl: string;
  status: UserStatus;
};

export type FriendProfile = {
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
  status: UserStatus;
};

export type PendingRequest = Friend & {
  direction: "sent" | "received";
};
