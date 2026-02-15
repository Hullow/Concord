import { UserStatus } from "@/types/user";

export type Friend = {
  id: number;
  displayName: string;
  username: string;
  avatarUrl: string;
};

export type FriendProfile = {
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
  status: UserStatus;
};
