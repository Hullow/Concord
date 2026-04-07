import { useEffect, useRef, useState } from "react";
import { io, type Socket } from "socket.io-client";

const WS_URL = import.meta.env.VITE_ANALYTICS_WS_URL;

if (!WS_URL) {
  console.warn("⚠️ VITE_ANALYTICS_WS_URL is not defined in .env");
}

export function useAnalyticsSocket(onUpdate: () => void) {
  const socketRef = useRef<Socket | null>(null);
  const [connected, setConnected] = useState(false);
  const [lastUpdateAt, setLastUpdateAt] = useState<string | null>(null);

  useEffect(() => {
    if (!WS_URL) return;

    const socket = io(WS_URL, {
      path: "/socket.io",
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionAttempts: 5,
      timeout: 10000,
    });

    socketRef.current = socket;

    socket.on("connect", () => {
      console.log("Analytics Socket connected successfully");
      setConnected(true);
    });

    socket.on("disconnect", () => {
      console.log("Analytics Socket disconnected");
      setConnected(false);
    });

    socket.on("analytics:update", (payload) => {
      console.log("Received analytics:update → refreshing", payload);
      setLastUpdateAt(new Date().toISOString());
      onUpdate();
    });

    socket.on("connect_error", (err) => {
      console.error("Socket connection error:", err.message || err);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [onUpdate]);

  return { connected, lastUpdateAt };
}