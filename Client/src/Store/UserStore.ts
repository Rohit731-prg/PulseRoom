import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../Utils/axiosInstance'
import toast from 'react-hot-toast'

export interface LoginIn {
  email: string,
  password: string
};

export interface SignupIn extends LoginIn {
  name: string,
  university: string,
}

interface UserDetails extends SignupIn {
  image: string,
  _id: string,
  auth: boolean
}

type Store = {
  email: null | string,
  user: null | UserDetails
  signUp: (data: SignupIn) => Promise<boolean>
  auth: (data: string) => Promise<void>
  login: (data: LoginIn) => Promise<boolean>
  updateImage: (data: any) => Promise<void>
  logout: () => void
}

const useUserStore = create<Store>()(
  persist(
    (set, get) => ({
      email: null,
      user: null,

      signUp: async (data: SignupIn) => {
        try {
          const res = api.post("/user/registration", data);

          toast.promise(res, {
            loading: "loading...",
            success: (res) => res.data.message || "Registration complete",
            error: (err) => err.response?.data?.message || err.message || "Internal Server Error"
          });

          const response = await res;
          console.log(response)
          set({ email: response?.data?.user });

          return true;
        } catch (error) {
          console.log(error);
          return false;
        }
      },

      auth: async (otp: string) => {
        try {
          const res = api.put("/user/auth", {
            email: get().email,
            otp
          });

          toast.promise(res, {
            loading: "loading...",
            success: (res) => res.data.message || "Auth success",
            error: (err) => err.response?.data?.message || err.message || "Internal Server Error"
          });

          const response = await res;

          // ✅ save user after verification
          set({ user: response.data.user });

        } catch (error) {
          console.log(error);
        }
      },

      login: async (data: LoginIn) => {
        try {
          const res = api.post("/user/login", data);

          toast.promise(res, {
            loading: "loading...",
            success: (res) => res.data.message || "Login success",
            error: (err) => err.response?.data?.message || err.message || "Internal Server Error"
          });

          const response = await res;
          console.log(response)
          set({ user: response.data.sendUser });

          return true;
        } catch (error) {
          console.log(error);
          return false;
        }
      },

      updateImage: async (data: any) => {
        try {
          const newDataForm = new FormData();
          newDataForm.append("image", data)
          const response = api.put("user/update-image", newDataForm, {
            headers: {
              "Content-Type": "multipart/form-data",
            }
          });

          toast.promise(response, {
            loading: "loading...",
            success: (res) => res.data.message || "Login success",
            error: (err) => err.response?.data?.message || err.message || "Internal Server Error"
          });
          const res = await response;
          set((state) => ({
            user: state.user
              ? { ...state.user, image: res.data.image }
              : state.user
          }));
        } catch (error) {
          console.log(error)
        }
      },

      logout: () => {
        set({ user: null, email: null });
      }
    }),
    {
      name: "user-storage", // key in localStorage
      partialize: (state) => ({
        user: state.user,
        email: state.email
      })
    }
  )
);

export default useUserStore;