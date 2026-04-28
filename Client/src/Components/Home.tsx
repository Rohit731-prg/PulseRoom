import { useNavigate } from "react-router-dom";
import useUserStore from "../Store/UserStore";
import useRoomStore, { type Room } from "../Store/RoomStore";
import { useState } from "react";
import Modal from "react-modal";
import { Toaster } from "react-hot-toast";

const customStyles = {
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
  },
};

function Home() {
  const [modalIsOpen, setIsOpen] = useState(false);

  const [isCreateRoom, setIsCreateRoom] = useState(true);
  function openModal(value: boolean) {
    setIsCreateRoom(value);
    setIsOpen(true);
  }

  function closeModal() {
    setIsOpen(false);
  }

  const navigate = useNavigate();
  const [roomDetails, setRoomDetails] = useState<Room>({
    roomID: "",
    roomName: "",
  });
  const [joinRoomStr, setJoinRoom] = useState<string>("");
  const { user } = useUserStore();
  const { createRoom, joinRoom } = useRoomStore();

  const create_room_join = async () => {
    const result = await createRoom(roomDetails);
    if (result) return navigate(`/room/${roomDetails.roomID}`);
  };

  const join_room = async () => {
    const result = await joinRoom(joinRoomStr);
    if (result) return navigate(`/room/${joinRoomStr}`);
  }

  const rooms: any[] = [];

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-100 to-gray-200">
      {/* 🔝 Header */}
      <header className="flex justify-between items-center px-6 py-4 bg-white/70 backdrop-blur-md shadow-sm">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">Chat Rooms 💬</h1>
          <p className="text-sm text-gray-500">
            Welcome, {user?.name || "User"}
          </p>
        </div>

        <button
          onClick={() => navigate("/user")}
          className="w-10 h-10 rounded-full overflow-hidden border shadow-sm"
        >
          <img
            src={user?.image || "https://via.placeholder.com/40"}
            alt="profile"
            className="w-full h-full object-cover"
          />
        </button>
      </header>

      {/* 🎯 Action Section */}
      <div className="px-6 mt-6">
        <div className="bg-white rounded-2xl p-6 shadow-md flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Start a Conversation 🚀
            </h2>
            <p className="text-sm text-gray-500">
              Create a room or join an existing one
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => openModal(true)}
              className="px-5 py-2 bg-black text-white rounded-xl hover:bg-gray-800 transition"
            >
              + Create
            </button>

            <button
              onClick={() => openModal(false)}
              className="px-5 py-2 border border-gray-300 rounded-xl hover:bg-gray-100 transition"
            >
              Join
            </button>
          </div>
        </div>
      </div>

      {/* 📦 Rooms */}
      <main className="px-6 mt-6">
        {rooms.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {rooms.map((room) => (
              <div
                key={room._id}
                onClick={() => navigate(`/room/${room.roomID}`)}
                className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-lg transition cursor-pointer border border-gray-100"
              >
                <h3 className="text-lg font-semibold text-gray-800">
                  {room.roomName}
                </h3>

                <p className="text-sm text-gray-500 mt-1">#{room.roomID}</p>

                <div className="flex justify-between items-center mt-4 text-xs text-gray-400">
                  <span>{room.participants?.length || 0} members</span>
                  <span>Active now</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center mt-20">
            <div className="text-5xl">💬</div>

            <h2 className="text-lg font-semibold text-gray-700 mt-4">
              No Rooms Yet
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              Create your first room and start chatting
            </p>

            <button
              onClick={() => openModal(true)}
              className="mt-4 px-6 py-2 bg-black text-white rounded-xl hover:bg-gray-800 transition"
            >
              Create Room
            </button>
          </div>
        )}
      </main>
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        style={customStyles}
        contentLabel="Room Modal"
      >
        <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-800">
              {isCreateRoom ? "Create Room 🚀" : "Join Room 🔗"}
            </h2>
            <button
              onClick={closeModal}
              className="text-gray-400 hover:text-black text-sm"
            >
              ✕
            </button>
          </div>

          {/* Body */}
          {isCreateRoom ? (
            <div className="space-y-4">
              <input
                type="text"
                value={roomDetails.roomID}
                onChange={(e) => setRoomDetails({ ...roomDetails, roomID: e.target.value })}
                placeholder="Room ID"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black outline-none"
              />

              <input
                type="text"
                value={roomDetails.roomName}
                onChange={(e) => setRoomDetails({ ...roomDetails, roomName: e.target.value })}
                placeholder="Room Name"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black outline-none"
              />

              <button 
                onClick={() => create_room_join()}
                className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition">
                Create Room
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <input
                type="text"
                value={joinRoomStr}
                onChange={(e) => setJoinRoom(e.target.value)}
                placeholder="Enter Room ID"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black outline-none"
              />

              <button 
              onClick={() => join_room()}
              className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition">
                Join Room
              </button>
            </div>
          )}
        </div>
      </Modal>
      <Toaster />
    </div>
  );
}

export default Home;
