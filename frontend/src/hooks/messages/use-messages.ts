"use client";

// import { fetchMessages, sendMessageAPI } from "@/lib/api/messages";
import type {
  Message,
  MessageContext,
  UseMessagesReturn,
} from "@/types/messages";
import { useCallback, useEffect, useRef, useState } from "react";
import { useMessageSocket } from "./use-message-socket";

const MESSAGES_PER_PAGE = 50;

// --- mock data ---

const MOCK_USERS = [
  { id: "user-1", username: "Alice" },
  { id: "user-2", username: "Bob" },
  { id: "user-3", username: "Charlie" },
];

const MOCK_CONTENTS = [
  "Hey, how's it going?",
  "Did you see the latest update?",
  "I'll push the fix tonight",
  "Sounds good, let me know",
  "Can you review my PR?",
  "Sure, I'll take a look",
  "The tests are passing now",
  "Nice work!",
  "Let's sync up tomorrow",
  "Agreed, talk then",
];

function createMockMessage(index: number, context: MessageContext): Message {
  const author = MOCK_USERS[index % MOCK_USERS.length];
  const baseTime = Date.now() - (100 - index) * 60_000;
  return {
    id: `mock-${index}`,
    content: MOCK_CONTENTS[index % MOCK_CONTENTS.length],
    authorId: author.id,
    author,
    createdAt: new Date(baseTime).toISOString(),
    updatedAt: new Date(baseTime).toISOString(),
    type: context.type,
    ...(context.type === "dm"
      ? { recipientId: context.recipientId }
      : { channelId: context.channelId, serverId: context.serverId }),
  };
}

// --- mock API functions ---

async function fetchMessages({
  context,
  cursor,
  limit,
}: {
  context: MessageContext;
  cursor?: string | null;
  limit: number;
}): Promise<{ messages: Message[]; hasMore: boolean; cursor: string | null }> {
  await new Promise((r) => setTimeout(r, 300));

  const startIndex = cursor ? parseInt(cursor, 10) : 0;
  const messages = Array.from({ length: Math.min(limit, 10) }, (_, i) =>
    createMockMessage(startIndex + i, context),
  );
  const nextCursor = startIndex + messages.length;

  return {
    messages,
    hasMore: nextCursor < 30,
    cursor: nextCursor < 30 ? String(nextCursor) : null,
  };
}

async function sendMessageAPI({
  content,
  context,
}: {
  content: string;
  context: MessageContext;
}): Promise<Message> {
  await new Promise((r) => setTimeout(r, 200));

  const author = MOCK_USERS[0];
  const now = new Date().toISOString();

  return {
    id: `msg-${Date.now()}`,
    content,
    authorId: author.id,
    author,
    createdAt: now,
    updatedAt: now,
    type: context.type,
    ...(context.type === "dm"
      ? { recipientId: context.recipientId }
      : { channelId: context.channelId, serverId: context.serverId }),
  };
}

export function useMessages(context: MessageContext): UseMessagesReturn {
  const [messages, setMessages] = useState<Message[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cursorRef = useRef<string | null>(null);
  const loadingRef = useRef(false);
  const contextRef = useRef(context);

  // Update context ref when context changes
  useEffect(() => {
    contextRef.current = context;
  }, [context]);

  // Handle new message from socket
  const handleNewMessage = useCallback((message: Message) => {
    setMessages((prev) => {
      // Deduplicate - check if message already exists
      if (prev.some((m) => m.id === message.id)) {
        return prev;
      }
      // Add to end (newest)
      return [...prev, message];
    });
  }, []);

  // Socket connection
  const { isConnected } = useMessageSocket({
    context,
    onMessage: handleNewMessage,
    enabled: true,
  });

  // Reset state when context changes (switching channels/DMs)
  useEffect(() => {
    setMessages([]);
    setHasMore(true);
    setError(null);
    cursorRef.current = null;
    loadingRef.current = false;
  }, [context.type, context.recipientId, context.channelId]);

  // Initial load
  useEffect(() => {
    let cancelled = false;

    async function loadInitial() {
      // Prevent duplicate loads
      if (loadingRef.current) return;

      setIsLoading(true);
      setError(null);
      loadingRef.current = true;

      try {
        const result = await fetchMessages({
          context: contextRef.current,
          limit: MESSAGES_PER_PAGE,
        });

        if (cancelled) return;

        setMessages(result.messages);
        setHasMore(result.hasMore);
        cursorRef.current = result.cursor;
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load messages",
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
          loadingRef.current = false;
        }
      }
    }

    loadInitial();

    return () => {
      cancelled = true;
    };
  }, [context.type, context.recipientId, context.channelId]);

  // Load more (pagination)
  const loadMore = useCallback(async () => {
    if (!hasMore || loadingRef.current) return;

    setIsLoading(true);
    loadingRef.current = true;

    try {
      const result = await fetchMessages({
        context: contextRef.current,
        cursor: cursorRef.current,
        limit: MESSAGES_PER_PAGE,
      });

      setMessages((prev) => [...result.messages, ...prev]);
      setHasMore(result.hasMore);
      cursorRef.current = result.cursor;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load more messages",
      );
    } finally {
      setIsLoading(false);
      loadingRef.current = false;
    }
  }, [hasMore]);

  // Send message with optimistic update
  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim()) return;

    const optimisticId = `temp-${Date.now()}-${Math.random()}`;

    // Get current user ID (you'll need to get this from your auth context)
    const currentUserId = "current-user-id"; // TODO: Replace with actual user ID

    const optimisticMessage: Message = {
      id: optimisticId,
      content: content.trim(),
      authorId: currentUserId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      type: contextRef.current.type,
      ...(contextRef.current.type === "dm"
        ? { recipientId: contextRef.current.recipientId }
        : {
            channelId: contextRef.current.channelId,
            serverId: contextRef.current.serverId,
          }),
    };

    // Optimistic update
    setMessages((prev) => [...prev, optimisticMessage]);

    try {
      const savedMessage = await sendMessageAPI({
        content: content.trim(),
        context: contextRef.current,
      });

      // Replace optimistic message with real one
      setMessages((prev) =>
        prev.map((m) => (m.id === optimisticId ? savedMessage : m)),
      );
    } catch (err) {
      // Remove optimistic message on error
      setMessages((prev) => prev.filter((m) => m.id !== optimisticId));
      setError(err instanceof Error ? err.message : "Failed to send message");
      throw err;
    }
  }, []);

  return {
    messages,
    hasMore,
    isLoading,
    error,
    sendMessage,
    loadMore,
    isConnected,
  };
}
