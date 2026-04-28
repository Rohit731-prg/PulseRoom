import express from "express"
import { authentication, login, registration } from "../Controller/UserController.js";

const router = express.Router();

router.post("/registration", registration);
router.put("/auth", authentication);
router.post("/login", login);

export default router;