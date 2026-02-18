"use client";

import { useSocketContext } from "@/lib/socket-context";
import { Message, MessageContext } from "@/types/messages";
import { useEffect, useRef } from "react";

interface UseMessageSocketParams {
  context: MessageContext;
  onMessage: (message: Message) => void;
  enabled?: boolean;
}

export function useMessageSocket({
  context,
  onMessage,
  enabled = true,
}: UseMessageSocketParams) {
  const socket = useSocketContext();

  // Stable callback refs to avoid re-subscribing
  const onMessageRef = useRef(onMessage);

  // Keep refs up to date
  useEffect(() => {
    onMessageRef.current = onMessage;
  });

  // Join/leave room based on context
  useEffect(() => {
    if (!enabled) return;

    const room =
      context.type === "dm"
        ? `dm:${context.recipientId}`
        : `channel:${context.channelId}`;

    socket.send("join_room", { room });

    return () => {
      socket.send("leave_room", { room });
    };
  }, [socket, context, enabled]);

  // Listen for new messages
  useEffect(() => {
    if (!enabled) return;

    const unsubscribe = socket.on("message:new", (payload) => {
      const message = payload as Message;

      // Verify message belongs to current context
      const belongsToContext =
        (context.type === "dm" &&
          message.recipientId === context.recipientId) ||
        (context.type === "channel" && message.channelId === context.channelId);

      if (belongsToContext) {
        onMessageRef.current(message);
      }
    });

    return unsubscribe;
  }, [socket, context, enabled]);

  return {
    isConnected: socket.connected,
  };
}
