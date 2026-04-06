const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const ROLES = ["admin", "analyst", "viewer"];
const STATUSES = ["active", "inactive"];

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      default: "",
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    role: {
      type: String,
      enum: ROLES,
      default: "viewer",
    },
    status: {
      type: String,
      enum: STATUSES,
      default: "active",
    },
  },
  { timestamps: true }
);

userSchema.pre("save", async function hashPasswordOnSave() {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 12);
});

userSchema.methods.comparePassword = function comparePassword(plain) {
  return bcrypt.compare(plain, this.password);
};

userSchema.set("toJSON", {
  transform(_doc, ret) {
    delete ret.password;
    return ret;
  },
});

const User = mongoose.model("User", userSchema);
User.ROLES = ROLES;
User.STATUSES = STATUSES;

module.exports = User;
