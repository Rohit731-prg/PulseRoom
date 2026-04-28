import jwt from "jsonwebtoken"
import User from "../Model/UserModel.js";

export const verify = async (req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) return res.status(401).json({ message: "Unauthorized - Token missing" });

        const decode = jwt.verify(token, process.env.JWT_CODE);
        const user = await User.findById(decode._id);
        if (!user) return res.status(401).json({ message: "User not verified please Login again" });

        req.user = user;
        next();
    } catch (error) {
        console.log(error);
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({ message: "Token expired" });
        }
        res.status(500).json({ message: "Internal server error" });
    }
}