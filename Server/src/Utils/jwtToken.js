import jwt from "jsonwebtoken"

export const generateToken = (payload) => {
    return jwt.sign(payload, process.env.JWT_CODE, {
        expiresIn: "7d"
    });
}