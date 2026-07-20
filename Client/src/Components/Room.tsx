import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { socket } from "../Utils/socket";
import useUserStore from "../Store/UserStore";
import toast, { Toaster } from "react-hot-toast";
import api from "../Utils/axiosInstance";

interface Typer {
  _id: string;
  name: string;
  image: string;
}

function Room() {
  const bottomRef = useRef(null);
  const containerRef = useRef(null);
  const { user } = useUserStore();
  const { roomID } = useParams();
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState<string>("");
  const [typer, setTyper] = useState<Typer | null>(null);

  const [perticipates, setPerticipates] = useState<any[]>([]);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const isNearBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight <
      100;
    if (isNearBottom) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const fetch_old_message = async () => {
    try {
      const res = await api.post("message/get-all-message", { roomID });
      console.log(res);
      setMessages(res.data.massages);
    } catch (err: any) {
      toast.error(
        err.response?.data?.message || err.message || "Internal Server Error",
      );
    }
  };

  useEffect(() => {
    fetch_old_message();
    const handleMessage = (data: any) => {
      setMessages((prev) => [...prev, data]);
    };

    const handleUsers = (data: any) => {
      setPerticipates(data);
    };

    const handelTyping = (data: any) => {
      setTyper(data);

      setTimeout(() => {
        setTyper((prev) => (prev?._id === data._id ? null : prev));
      }, 1500);
    };

    const handleShowLeft = (data: any) => {
      console.log("User left: ", data);
      toast.success(`${data.name} left the Room..!`);
    };

    socket.on("received-message", handleMessage);
    socket.on("room-users", handleUsers);
    socket.on("user-typing", handelTyping);
    socket.on("user-left", handleShowLeft);

    return () => {
      socket.off("received-message", handleMessage);
      socket.off("room-users", handleUsers);
      socket.off("user-typing", handelTyping);
      socket.off("user-left", handleShowLeft);
    };
  }, []);

  useEffect(() => {
    console.log("Joining room:", roomID);

    if (!socket.connected) {
      socket.connect();
    }

    socket.emit("join-room", roomID);

    return () => {
      socket.emit("leave-room", roomID); // ✅ better
    };
  }, [roomID]);

  const send_message = async () => {
    if (!input.trim()) return;
    socket.emit("send-message", {
      message: input,
      roomID: roomID,
    });
    setInput("");
  };
  return (
    <div className="h-screen flex flex-col bg-[#f7f7f7]">
      <header className="flex items-center justify-between px-4 py-3 bg-white shadow-sm">
        <button className="text-gray-600">←</button>

        <div className="text-center">
          <h1 className="text-sm font-semibold">{roomID}</h1>
          <p className="text-[10px] text-gray-400">Online chat</p>
        </div>

        <button className="text-gray-600">⋮</button>
      </header>

      {/* 🔥 Participants */}
      <div className="flex gap-3 px-4 py-3 bg-white border-b overflow-x-auto">
        {perticipates.map((u) => (
          <div key={u._id} className="flex flex-col items-center min-w-12.5">
            <img
              src={u.image || "https://i.pravatar.cc/40"}
              className="w-10 h-10 rounded-full border-2 border-green-400"
            />
            <p className="text-[10px] mt-1 text-gray-500 truncate">{u.name}</p>
          </div>
        ))}
      </div>

      {/* 🔥 Chat */}
      <main
        ref={containerRef}
        className="flex-1 overflow-y-auto px-3 py-4 space-y-3"
      >
        {user &&
          messages.map((msg, i) => {
            const isMe = msg.sender._id?.toString() === user._id?.toString();

            return (
              <div
                key={i}
                className={`flex items-end gap-2 ${
                  isMe ? "justify-end" : "justify-start"
                }`}
              >
                {!isMe && (
                  <img
                    src={msg.sender.image || "https://i.pravatar.cc/40"}
                    className="w-7 h-7 rounded-full"
                  />
                )}

                <div className="flex flex-col max-w-[70%]">
                  <div
                    className={`px-4 py-2 text-sm rounded-2xl shadow-sm ${
                      isMe
                        ? "bg-green-500 text-white rounded-br-none"
                        : "bg-white text-gray-800 rounded-bl-none"
                    }`}
                  >
                    {msg.message}
                  </div>

                  <span className="text-[10px] text-gray-400 mt-1">
                    {new Date(msg.createdAt).toLocaleTimeString()}
                  </span>
                </div>

                {isMe && (
                  <img
                    src={user.image || "https://i.pravatar.cc/40"}
                    className="w-7 h-7 rounded-full"
                  />
                )}
              </div>
            );
          })}

        {/* 🔥 Typing */}
        {typer && (
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <img
              src={typer.image || "https://i.pravatar.cc/40"}
              className="w-5 h-5 rounded-full"
            />
            <span>{typer.name} is typing...</span>
          </div>
        )}
        <div ref={bottomRef}></div>
      </main>

      {/* 🔥 Input */}
      <div className="px-3 py-3 bg-white border-t">
        <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-full">
          <input
            value={input}
            onChange={(e) => {
              socket.emit("typing", { roomID });
              setInput(e.target.value);
            }}
            className="flex-1 bg-transparent outline-none text-sm"
            placeholder="Type a message..."
          />

          <button
            onClick={send_message}
            className="bg-green-500 text-white px-3 py-1 rounded-full text-sm"
          >
            ➤
          </button>
        </div>
      </div>

      <Toaster />
    </div>
  );
}

export default Room;
