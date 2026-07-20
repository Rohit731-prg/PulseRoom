import express from "express"
import { verify } from "../Middleware/jwtVerify.js";
import { getAllMessages } from "../Controller/MessageController.js";

const router = express.Router();

router.post("/get-all-message", verify, getAllMessages);

export default router;