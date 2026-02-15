export type Message = {
  id: string;
  author: string;
  authorAvatarUrl: string;
  createdAt: Date;
  content: string;
};

export type MessageGroup = {
  id: string;
  author: string;
  authorAvatarUrl: string;
  messages: Message[];
};
