// types/messages.ts

export type MessageType = "dm" | "channel";

export interface User {
  id: string;
  username: string;
  avatar?: string;
}

export interface Message {
  id: string;
  content: string;
  authorId: string;
  author?: User;
  createdAt: string;
  updatedAt: string;
  type: MessageType;
  // For DMs
  recipientId?: string;
  // For channels
  channelId?: string;
  serverId?: string;
}

export interface MessageContext {
  type: MessageType;
  // For DMs
  recipientId?: string;
  // For channels
  channelId?: string;
  serverId?: string;
}

export interface MessageState {
  messages: Message[];
  hasMore: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface UseMessagesReturn extends MessageState {
  sendMessage: (content: string) => Promise<void>;
  loadMore: () => Promise<void>;
  isConnected: boolean;
}
