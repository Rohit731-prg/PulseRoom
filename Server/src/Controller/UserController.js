import User from "../Model/UserModel.js";
import { generateToken } from "../Utils/jwtToken.js";
import { otpGenerate } from "../Utils/OTP.js";
import { comparePassword, generatePassword } from "../Utils/Password.js";
import { sendmail } from "../Utils/sendMail.js";

export const registration = async (req, res) => {
  const { name, email, university, password } = req.body || {};
  if (!name || !email || !university || !password)
    return res.status(400).json({ message: "All detials are require" });
  try {
    const is_exist = await User.findOne({ email });
    if (is_exist)
      return res.status(400).json({ message: "User already exist" });

    const hashPassword = await generatePassword(password);
    const OTP = otpGenerate();

    const newUsr = new User({
      name,
      university,
      email,
      password: hashPassword,
      otp: OTP,
    });
    await newUsr.save();
    await sendmail(email, OTP);
    return res
      .status(201)
      .json({ message: "User Registration successful", user: email });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const authentication = async (req, res) => {
  console.log("Request body: ", req.body);
  const { email, otp } = req.body;
  if (!email || !otp)
    return res.status(400).json({ message: "All detials are require" });
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User already exist" });
    if (user.otp != otp)
      return res.status(400).json({ message: "otp does not match" });

    await User.findByIdAndUpdate({ _id: user._id }, { $set: { auth: true } });
    return res.status(200).json({ message: "User signup complete" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password)
    return res.status(400).json({ message: "All detials are require" });
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User already exist" });
    if (!user.auth)
      return res.status(400).json({ message: "User not authenticate" });

    const password_match = await comparePassword(password, user.password);
    if (!password_match)
      return res.status(400).json({ message: "Password not match" });

    const sendUser = await User.findById(user._id).select("-otp");
    const token = generateToken({ _id: user._id });
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false, // true in production (HTTPS)
      path: "/",
    });
    res.cookie("token", token, { httpOnly: true });
    return res.status(200).json({ sendUser });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const updateProfileImage = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user._id, { $set: { image: req.image }});
    return res.status(200).json({ message: "User Profile updated..!", image: req.image });
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}