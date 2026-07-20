import Message from "../Model/MessageModel.js";
import Room from "../Model/RoomModel.js";
import User from "../Model/UserModel.js";
const userRoomMap = new Map();

export const socketHandler = async (io) => {
  io.on("connection", async (socket) => {
    const user = socket.user;

    socket.on("join-room", async (roomID) => {
      const user = await User.findById(socket.user._id);

      const room = await Room.findOne({ roomID }).populate(
        "pertisipate",
        "name image",
      );
      if (!room) return socket.emit("error", "room not found");

      const isUserInRoom = room.pertisipate.some(
        (u) => u._id.toString() === socket.user._id.toString(),
      );

      if (!isUserInRoom) {
        return socket.emit("error", "Not authorized");
      }

      socket.join(roomID);
      userRoomMap.set(socket.id, roomID);
      io.to(roomID).emit("room-users", room.pertisipate);
    });

    socket.on("send-message", async ({ message, roomID }) => {
      const room = await Room.findOne({ roomID });
      if (!room) return socket.emit("error", "room not found");
      if (!room.pertisipate.includes(socket.user._id)) {
        return socket.emit("error", "you are not in room");
      }
      const newMessage = new Message({
        roomID,
        sender: socket.user._id,
        message,
      });
      await newMessage.save();
      const user = await User.findById(socket.user._id).select("_id name image");
      io.to(roomID).emit("received-message", {
        message,
        sender: {
          _id: user._id,
          name: user.name,
          image: user.image,
        },
        createdAt: new Date(),
      });
    });

    socket.on("typing", async ({ roomID }) => {
      console.log(socket.user)
      const user = await User.findById(socket.user._id).select("_id name image");
      socket.to(roomID).emit("user-typing", {
        _id: user._id,
        name: user.name,
        image: user.image,
      });
    });

    socket.on("disconnect", async () => {
      const roomID = userRoomMap.get(socket.id);

      if (roomID && socket.user?._id) {
        await Room.updateOne(
          { roomID },
          { $pull: { pertisipate: socket.user._id } }, // ✅ correct
        );
        const user = await User.findById(socket.user._id).select("_id name");
        socket.to(roomID).emit("user-left", {
          name: user.name
        });
        userRoomMap.delete(socket.id);
      }
      console.log("Disconnected:", socket.user);
    });
  });
};
