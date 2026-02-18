"use client";

import type { UseMessagesReturn } from "@/types/messages";
import { useMessages } from "./use-messages";

/**
 * Hook for managing channel messages with a specific channel.
 *
 * @param channelId - The ID of the channel to chat with
 * @returns Message state and actions
 *
 * @example
 * ```tsx
 * function ChannelView({ channelId }: { channelId: string }) {
 *   const { messages, sendMessage, isConnected } = useChannelMessages(channelId)
 *
 *   return (
 *     <div>
 *       {!isConnected && <div>Reconnecting...</div>}
 *       <MessageList messages={messages} />
 *       <MessageInput onSend={sendMessage} />
 *     </div>
 *   )
 * }
 * ```
 */
export function useChannelMessages(channelId: string): UseMessagesReturn {
  return useMessages({
    type: "channel",
    channelId,
  });
}
