import mongoose, { Schema } from "mongoose";

const RoomSchema = new Schema({
    roomName: { type: String, required: true },
    roomID: { type: String, required: true, unique: true },
    university: { type: String, required: true },
    createBy: { type: Schema.Types.ObjectId, required: true, ref: "User" },
    pertisipate: [{type: Schema.Types.ObjectId, ref: "User"}]
}, {
    timestamps: true
});

const Room = mongoose.model("Room", RoomSchema);
export default Room;