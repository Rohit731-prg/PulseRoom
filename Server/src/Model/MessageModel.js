import mongoose, { Schema } from "mongoose";

const MessageSchema = new Schema({
    roomID: { type: String, required: true },
    sender: { type: Schema.Types.ObjectId, ref: "User", required: true },
    message: { type: String },
    image: { type: String }
}, {
    timestamps: true
});

const Message = mongoose.model("Message", MessageSchema);
export default Message;