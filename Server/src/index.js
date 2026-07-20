import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import "dotenv/config";
import { connectDB } from "./Config/ConnectDB.js";
import jwt from "jsonwebtoken";
import UserRoute from "./Router/UserRoute.js";
import RoomRoute from "./Router/RoomRoute.js";
import MessageRoute from "./Router/MessageRoute.js";
import CollageRoute from "./Router/CollageRoute.js"
import cookieParser from "cookie-parser";
import cookie from "cookie";
import { socketHandler } from "./Socket/SocketHandler.js";

const port = process.env.PORT || 4000;
const app = express();
const server = http.createServer(app);

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

io.use((socket, next) => {
  console.log("Server conneced with Socket.io");
  try {
    const rawCookie = socket.handshake.headers.cookie;
    if (!rawCookie) {
      return next(new Error("No cookie"));
    }
    const parsed = cookie.parse(rawCookie);
    const token = parsed.token;
    if (!token) {
      return next(new Error("Token missing"));
    }
    const decoded = jwt.verify(token, process.env.JWT_CODE);
    socket.user = decoded;
    next();
  } catch (error) {
    next(new Error("Unauthorized")); // ❗ FIX (don’t throw)
  }
});

socketHandler(io);

app.use("/api/user", UserRoute);
app.use("/api/room", RoomRoute);
app.use("/api/message", MessageRoute);
app.use("/api/uni", CollageRoute);

await connectDB();
server.listen(port, () => {
  console.log("Server is running on port no: ", port);
});
