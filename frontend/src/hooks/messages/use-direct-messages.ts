"use client";

// hooks/useDirectMessages.ts
import type { UseMessagesReturn } from "@/types/messages";
import { useMessages } from "./use-messages";

/**
 * Hook for managing direct messages with a specific user.
 *
 * @param recipientId - The ID of the user to chat with
 * @returns Message state and actions
 *
 * @example
 * ```tsx
 * function DMView({ friendId }: { friendId: string }) {
 *   const { messages, sendMessage, isConnected } = useDirectMessages(friendId)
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
export function useDirectMessages(recipientId: string): UseMessagesReturn {
  return useMessages({
    type: "dm",
    recipientId,
  });
}
