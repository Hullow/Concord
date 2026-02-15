import { UserStatus } from "@/types/user";

export type ServerMember = {
  username: string;
  avatarUrl: string;
  status: UserStatus;
  role: "owner" | "admin" | "member";
};

export type Server = {
  serverId: string;
  serverName: string;
  voiceChannels: VoiceChannel[];
  textChannels: TextChannel[];
  members: ServerMember[];
};

export type Channel = {
  id: string;
  name: string;
  users: ServerMember[];
};

export type VoiceChannel = Channel & {};

export type TextChannel = Channel & {};
