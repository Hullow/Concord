import { useEffect, useRef, useState } from "react";
import { io, type Socket } from "socket.io-client";

const WS_URL = import.meta.env.VITE_ANALYTICS_WS_URL || window.location.origin;

export function useAnalyticsSocket(onUpdate: () => void) {
  const socketRef = useRef<Socket | null>(null);
  const [connected, setConnected] = useState(false);
  const [lastUpdateAt, setLastUpdateAt] = useState<string | null>(null);

  useEffect(() => {
    const socket = io(WS_URL, {
      path: "/socket.io",
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
    });

    socketRef.current = socket;

    socket.on("connect", () => {
      console.log("Analytics WebSocket connected");
      setConnected(true);
    });

    socket.on("disconnect", () => {
      console.log("Analytics WebSocket disconnected");
      setConnected(false);
    });

    socket.on("analytics:update", () => {
      console.log("Analytics update received");
      setLastUpdateAt(new Date().toISOString());
      onUpdate();
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [onUpdate]);

  return {
    connected,
    lastUpdateAt,
  };
}
