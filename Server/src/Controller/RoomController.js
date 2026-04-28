import Room from "../Model/RoomModel.js";

export const createRoom = async (req, res) => {
    const { roomID, roomName } = req.body || {};
    if (!roomID || !roomName) return res.status(400).json({ message: "All detials are require" });
    try {
        const is_exist = await Room.findOne({ roomID });
        if (is_exist) return res.status(400).json({ message: "Room already created" });

        const newRoom = new Room({
            roomID, roomName, university: req.user.university, createBy: req.user._id
        });
        await newRoom.save();
        await Room.findOneAndUpdate({ roomID: roomID }, { $push: { pertisipate: req.user._id }});
        return res.status(200).json({ message: "Room create successful" });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export const joinRoom = async (req, res) => {
    const { roomID } = req.body || {};
    if (!roomID) return res.status(400).json({ message: "RoomID is require" });
    try {
        const room = await Room.findOne({ roomID });
        if (!room) return res.status(400).json({ message: "Room not found" });
        if (room.university != req.user.university) return res.status(400).json({ message: "You are not from same university" });
        if (room.pertisipate.includes(req.user._id)) return res.status(200).json({ message: "You are now in room" });
        if (room.pertisipate.length > 15) return res.status(400).json({ message: "10 student already in room" });

        await Room.findByIdAndUpdate(room._id, { $push: { pertisipate: req.user._id }}, { new: true });
        return res.status(200).json({ message: "You are now in room" });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

export const getAllRooms = async (req, res) => {    }