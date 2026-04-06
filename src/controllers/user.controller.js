const User = require("../models/User.model");

async function list(req, res) {
  const users = await User.find().sort({ createdAt: -1 });
  return res.json({ users: users.map((u) => u.toJSON()) });
}

async function getById(req, res) {
  const { id } = req.params;
  const user = await User.findById(id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  if (req.user.role !== "admin" && req.user._id.toString() !== id) {
    return res.status(403).json({ message: "Insufficient permissions" });
  }
  return res.json({ user: user.toJSON() });
}

async function updateProfile(req, res) {
  const { id } = req.params;
  if (req.user.role !== "admin" && req.user._id.toString() !== id) {
    return res.status(403).json({ message: "Insufficient permissions" });
  }
  const { name, email, status } = req.body;
  const user = await User.findById(id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  if (typeof name === "string") user.name = name;
  if (req.user.role === "admin" && typeof status === "string") {
    if (!User.STATUSES.includes(status)) {
      return res.status(400).json({
        message: `status must be one of: ${User.STATUSES.join(", ")}`,
      });
    }
    user.status = status;
  }
  if (typeof email === "string" && req.user.role === "admin") {
    user.email = email.toLowerCase();
  } else if (typeof email === "string" && req.user._id.toString() === id) {
    user.email = email.toLowerCase();
  }
  try {
    await user.save();
    return res.json({ user: user.toJSON() });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Email already in use" });
    }
    return res.status(500).json({ message: "Update failed" });
  }
}

async function updateRole(req, res) {
  const { id } = req.params;
  const { role } = req.body;
  if (!User.ROLES.includes(role)) {
    return res.status(400).json({
      message: `Role must be one of: ${User.ROLES.join(", ")}`,
    });
  }
  const user = await User.findById(id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  user.role = role;
  await user.save();
  return res.json({ user: user.toJSON() });
}

module.exports = { list, getById, updateProfile, updateRole };
