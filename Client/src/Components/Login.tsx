import React, { useEffect, useState } from "react";
import useUserStore, { type LoginIn, type SignupIn } from "../Store/UserStore";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import api from "../Utils/axiosInstance";

function Login() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const { signUp, login } = useUserStore();
  const [universities, setUniversities] = useState<any[]>([]);
  const [collages, setCollages] = useState<any[]>([]);

  const [loginDetails, setLoginDetails] = useState<LoginIn>({
    email: "",
    password: "",
  });

  const [signupDetails, setSignupDetails] = useState<SignupIn>({
    name: "",
    university: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isLogin) {
      const result = await login(loginDetails);
      if (result) return navigate("home");
    } else {
      const result = await signUp(signupDetails);
      if (result) return navigate("/auth");
    }
  };

  const fetch_university = async () => {
    try {
      const res = await api.get("uni/university");
      console.log(res.data.universits);
      setUniversities(res.data.universits);
    } catch (error: any) {
      console.log(error);
      toast.error(error.response.data.message || "Internal Server Error");
    }
  };
  useEffect(() => {
    fetch_university();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        {/* Title */}
        <h2 className="text-2xl font-semibold text-center text-gray-800">
          {isLogin ? "Welcome Back 👋" : "Create Account 🚀"}
        </h2>

        <p className="text-sm text-gray-500 text-center mt-2">
          {isLogin ? "Login to continue" : "Signup to get started"}
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {!isLogin && (
            <>
              <input
                type="text"
                placeholder="Name"
                value={signupDetails.name}
                onChange={(e) =>
                  setSignupDetails({ ...signupDetails, name: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black outline-none"
              />

              <select
                value={signupDetails.university}
                onChange={(e) =>
                  setSignupDetails({
                    ...signupDetails,
                    university: e.target.value,
                  })
                }
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black outline-none"
              >
                <option value="">Select University</option>
                {universities.map((uni, index) => (
                  <option key={index} value={uni.name}>
                    {uni.name}
                  </option>
                ))}
              </select>
            </>
          )}

          <input
            type="email"
            placeholder="Email"
            value={isLogin ? loginDetails.email : signupDetails.email}
            onChange={(e) =>
              isLogin
                ? setLoginDetails({ ...loginDetails, email: e.target.value })
                : setSignupDetails({ ...signupDetails, email: e.target.value })
            }
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            value={isLogin ? loginDetails.password : signupDetails.password}
            onChange={(e) =>
              isLogin
                ? setLoginDetails({ ...loginDetails, password: e.target.value })
                : setSignupDetails({
                    ...signupDetails,
                    password: e.target.value,
                  })
            }
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black outline-none"
          />

          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        {/* Toggle */}
        <p className="text-sm text-center mt-4 text-gray-600">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span
            onClick={() => setIsLogin(!isLogin)}
            className="ml-1 text-black font-medium cursor-pointer"
          >
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>
      </div>
      <Toaster />
    </div>
  );
}

export default Login;
