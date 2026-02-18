// Mock socket server for testing

import logger from "@/lib/logger";
import { Server } from "socket.io";

const io = new Server(3001, {
  cors: { origin: "*" },
});

const rooms = new Map(); // roomId -> Set<socket.id>

io.on("connection", (socket) => {
  socket.on("room:join", ({ roomId }) => {
    socket.join(roomId);
  });

  socket.on("message:send", ({ roomId, text }) => {
    logger.info("server: message:send: " + roomId + " " + text);
    io.to(roomId).emit("message:new", {
      userId: socket.id,
      text,
      timestamp: Date.now(),
    });
  });

  socket.on("room:leave", ({ roomId }) => {
    socket.leave(roomId);
  });
});
