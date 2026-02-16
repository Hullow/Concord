import { api } from "@/services/api-client";
import type { Message } from "@/types/messages";

export const messageQueries = {
  list: (channelId: string) =>
    api.get<Message[]>(`/channels/${channelId}/messages`),
  send: (channelId: string, body: { content: string }) =>
    api.post<Message>(`/channels/${channelId}/messages`, body),
};
