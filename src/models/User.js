const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    role: {
      type: String,
      enum: ["admin", "manager", "cashier", "waiter"],
      default: "manager",
    },

    isSubscribed: {
      type: Boolean,
      default: false,
    },

    restaurant: {
      name: { type: String },
      address: { type: String },
      phone: { type: String },
      logo: { type: String },
    },

    status: {
      type: String,
      default: "panding",
    },
  },
  { timestamps: true },
);

// Avoid OverwriteModelError in Next.js
module.exports = mongoose.models.User || mongoose.model("User", userSchema);
