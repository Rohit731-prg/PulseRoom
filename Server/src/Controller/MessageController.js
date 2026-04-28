import Message from "../Model/MessageModel.js";

export const createMessage = async (req, res) => {
    const { roomID, message } = req.body;
    if (!roomID || !message) return res.status(400).json({ message: "All details are require" });
    try {
        const newMessage = new Message({
            roomID, message, sender: req.user._id
        });
        await newMessage.save();
        return res.status(201).json({ message: "Message saved" });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export const getAllMessages = async (req, res) => {
    try {
        const massages = await Message.find({ roomID });
        return res.status(200).json({ messages });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}