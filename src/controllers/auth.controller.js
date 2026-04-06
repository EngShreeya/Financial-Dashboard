const User = require("../models/User.model");
const { signToken } = require("../utils/jwt");

async function register(req, res) {
  try {
    const { email, password, name } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ message: "Email already registered" });
    }
    const isFirstUser = (await User.countDocuments()) === 0;
    const user = await User.create({
      email: email.toLowerCase(),
      password,
      name: name || "",
      role: isFirstUser ? "admin" : "viewer",
      status: "active",
    });
    const token = signToken(user._id.toString());
    return res.status(201).json({
      token,
      user: user.toJSON(),
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Email already registered" });
    }
    return res.status(500).json({ message: "Registration failed" });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }
    const user = await User.findOne({ email: email.toLowerCase() }).select(
      "+password"
    );
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    if (user.status !== "active") {
      return res.status(403).json({ message: "Account is inactive" });
    }
    const ok = await user.comparePassword(password);
    if (!ok) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = signToken(user._id.toString());
    return res.json({
      token,
      user: user.toJSON(),
    });
  } catch {
    return res.status(500).json({ message: "Login failed" });
  }
}

async function me(req, res) {
  return res.json({ user: req.user.toJSON() });
}

module.exports = { register, login, me };
