import type { Message } from "@/types/messages";

export type MessageGroup = {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  messages: Message[];
};
