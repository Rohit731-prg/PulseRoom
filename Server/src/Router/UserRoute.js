import express from "express"
import { authentication, login, registration, updateProfileImage } from "../Controller/UserController.js";
import { upload, uploadImage } from "../Middleware/multer.js";
import { verify } from "../Middleware/jwtVerify.js";

const router = express.Router();

router.post("/registration", registration);
router.put("/auth", authentication);
router.post("/login", login);
router.put("/update-image", verify, upload.single("image"), uploadImage, updateProfileImage);

export default router;