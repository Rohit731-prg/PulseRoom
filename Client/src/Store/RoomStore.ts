import { create } from 'zustand'
import api from '../Utils/axiosInstance'
import toast from 'react-hot-toast'

export interface Room {
    roomID: string
    roomName: string
};

type Store = {
    rooms: null
    createRoom: (data: Room) => Promise<boolean>
    joinRoom: (roomID: string) => Promise<boolean>
}

const useRoomStore = create<Store>()((set) => ({
    rooms: null,
    createRoom: async (data: Room) => {
        try {
            const res = api.post("/room/create-room", data);
            toast.promise(res, {
                loading: "loading...",
                success: (res) => res.data.message || "Room created",
                error: (err) => err.response.data.message || err.message || "Internal Server Error"
            });
            await res;
            return true;
        } catch (error) {
            console.log("Error from create room: ", error);
            return false;
        }
    },
    joinRoom: async (roomID: string) => {
        try {
            const res = api.post("/room/join-room", {
                roomID
            });
            toast.promise(res, {
                loading: "loading...",
                success: (res) => res.data.message || "Room join",
                error: (err) => err.response.data.message || err.message || "Internal Server Error"
            });
            await res;
            return true;
        } catch (error) {
            console.log("Error from join room: ", error);
            return false;
        }
    }
}));

export default useRoomStore;