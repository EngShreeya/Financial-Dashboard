require("dotenv").config();

const mongoose = require("mongoose");
const { connectDatabase } = require("../config/database");
const User = require("../models/User.model");
const Record = require("../models/Record.model");

async function upsertUser({ name, email, password, role, status }) {
  let user = await User.findOne({ email: email.toLowerCase() }).select("+password");
  if (!user) {
    user = new User({ name, email, password, role, status });
  } else {
    user.name = name;
    user.role = role;
    user.status = status;
    // Keep seed credentials predictable for local development.
    user.password = password;
  }
  await user.save();
  return user;
}

async function seed() {
  await connectDatabase();
  console.log("Connected to MongoDB");

  const adminUser = await upsertUser({
    name: "Admin User",
    email: "admin@finance.local",
    password: "Admin@123",
    role: "admin",
    status: "active",
  });

  const analystUser = await upsertUser({
    name: "Analyst User",
    email: "analyst@finance.local",
    password: "Analyst@123",
    role: "analyst",
    status: "active",
  });

  await Record.deleteMany({ createdBy: { $in: [adminUser._id, analystUser._id] } });

  const sampleRecords = [
    {
      amount: 5000,
      type: "income",
      category: "Salary",
      date: new Date("2026-04-01T09:00:00.000Z"),
      notes: "Monthly salary credited",
      createdBy: adminUser._id,
    },
    {
      amount: 350,
      type: "expense",
      category: "Food",
      date: new Date("2026-04-02T13:30:00.000Z"),
      notes: "Team lunch",
      createdBy: adminUser._id,
    },
    {
      amount: 220,
      type: "expense",
      category: "Travel",
      date: new Date("2026-04-03T08:00:00.000Z"),
      notes: "Cab to client meeting",
      createdBy: analystUser._id,
    },
    {
      amount: 1200,
      type: "income",
      category: "Freelance",
      date: new Date("2026-04-04T16:00:00.000Z"),
      notes: "Analytics consulting payout",
      createdBy: analystUser._id,
    },
    {
      amount: 180,
      type: "expense",
      category: "Utilities",
      date: new Date("2026-04-05T10:15:00.000Z"),
      notes: "Internet and cloud services",
      createdBy: adminUser._id,
    },
  ];

  await Record.insertMany(sampleRecords);

  console.log("Seed completed successfully");
  console.log("Users:");
  console.log(" - admin@finance.local / Admin@123 (admin)");
  console.log(" - analyst@finance.local / Analyst@123 (analyst)");
  console.log(`Inserted ${sampleRecords.length} financial records`);
}

seed()
  .catch((err) => {
    console.error("Seed failed:", err.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    try {
      await mongoose.connection.close();
      console.log("Database connection closed");
    } catch {
      // no-op
    }
  });
