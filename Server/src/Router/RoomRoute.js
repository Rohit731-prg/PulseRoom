import express from "express"
import { verify } from "../Middleware/jwtVerify.js";
import { createRoom, getAllRooms, joinRoom } from "../Controller/RoomController.js";

const router = express.Router();

router.post("/create-room", verify, createRoom);
router.post("/join-room", verify, joinRoom);
router.get("/get-all-rooms", verify, getAllRooms);

export default router;