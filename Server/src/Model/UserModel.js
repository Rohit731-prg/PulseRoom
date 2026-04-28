import mongoose, { Schema } from "mongoose";

const UserSchema = new Schema({
    name: { type: String, require: true },
    email: { type: String, require: true, unique: true },
    university: { type: String, require: true },
    password: { type: String, require: true },
    image: { type: String, default: "https://cdn-icons-png.flaticon.com/128/560/560277.png" },
    auth: { type: Boolean, default: false },
    otp: { type: String }
}, {
    timestamps: true
});

const User = mongoose.model("User", UserSchema);
export default User;