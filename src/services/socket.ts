import { Server } from "socket.io";
import type http from "http";

let io: Server | null = null;

export const initSocket = (server: http.Server) => {
  io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL || "*",
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    socket.on("join:event", (eventId: string) => {
      socket.join(`event:${eventId}`);
    });
  });
};

export const getIO = () => io;
