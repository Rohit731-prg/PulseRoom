import express from "express"
import { Dept, University } from "../Utils/University.js";

const router = express.Router();

router.get("/university", (req, res) => {
    try {
        const universits = University;
        return res.status(200).json({ universits });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

export default router;