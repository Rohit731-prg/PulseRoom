import { useState } from "react";
import useUserStore from "../Store/UserStore";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

function Account() {
  const navigate = useNavigate();
  const { user, updateImage } = useUserStore();
  const [preview, setPreview] = useState<string | null>(null);

  // Handle image change
  const handleImageChange = async (e: any) => {
    const file = e.target.files[0];
    if (!file) return toast.error("Selete a image");
    await updateImage(file);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-100 to-gray-200 flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">

        {/* 🔥 Profile Image */}
        <div className="flex flex-col items-center">
          <div className="relative">
            <img
              src={preview || user?.image}
              alt="profile"
              className="w-24 h-24 rounded-full object-cover border-4 border-white shadow"
            />

            {/* Upload button */}
            <label className="absolute bottom-0 right-0 bg-black text-white p-1.5 rounded-full cursor-pointer text-xs">
              ✎
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          </div>

          <h2 className="mt-4 text-xl font-semibold text-gray-800">
            {user?.name}
          </h2>

          <p className="text-sm text-gray-500">{user?.email}</p>
        </div>

        {/* 🔥 Info Section */}
        <div className="mt-6 space-y-4">

          <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-xs text-gray-400">University</p>
            <p className="text-sm font-medium text-gray-700">
              {user?.university}
            </p>
          </div>

          <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-xs text-gray-400">Account Status</p>
            <p className="text-sm font-medium text-green-600">
              {user?.auth ? "Verified" : "Not Verified"}
            </p>
          </div>

        </div>

        {/*  Action buttons */}
        <div className="mt-6 flex gap-3">

          <button className="flex-1 bg-black text-white py-2 rounded-lg text-sm">
            Save Changes
          </button>

          <button 
          onClick={() => navigate("/")}
          className="flex-1 border border-gray-300 py-2 rounded-lg text-sm text-gray-600">
            Logout
          </button>

        </div>

      </div>
      <Toaster />
    </div>
  );
}

export default Account;