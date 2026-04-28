import { useState } from "react";
import useUserStore from "../Store/UserStore";
import { useNavigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

function Auth() {
    const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const { auth } = useUserStore();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!otp) return;
    await auth(otp);
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-sm">
        
        <h2 className="text-2xl font-semibold text-gray-800 text-center">
          Welcome Back 👋
        </h2>

        <p className="text-sm text-gray-500 text-center mt-2">
          Enter your OTP to continue
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />

          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
          >
            Verify & Login
          </button>

        </form>

      </div>
      <Toaster />
    </div>
  );
}

export default Auth;