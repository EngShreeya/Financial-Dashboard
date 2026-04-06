const Record = require("../models/Record.model");

function parseDate(value) {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

async function list(req, res) {
  const { type, category, startDate, endDate, page, limit, sort } = req.query;
  const filter = { createdBy: req.user.id };
  if (type === "income" || type === "expense") filter.type = type;
  if (category) filter.category = new RegExp(`^${category.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i");
  if (startDate && !parseDate(startDate)) {
    return res.status(400).json({ message: "Invalid startDate. Use a valid date format" });
  }
  if (endDate && !parseDate(endDate)) {
    return res.status(400).json({ message: "Invalid endDate. Use a valid date format" });
  }
  const start = parseDate(startDate);
  const end = parseDate(endDate);
  if (start || end) {
    filter.date = {};
    if (start) filter.date.$gte = start;
    if (end) filter.date.$lte = end;
  }

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));
  const skip = (pageNum - 1) * limitNum;
  const sortOrder = sort === "asc" || sort === "date" ? 1 : -1;

  const [records, total] = await Promise.all([
    Record.find(filter)
    .populate("createdBy", "email name role")
    .sort({ date: sortOrder })
    .skip(skip)
    .limit(limitNum),
    Record.countDocuments(filter),
  ]);

  return res.json({
    records,
    total,
    currentPage: pageNum,
    totalPages: Math.ceil(total / limitNum) || 1,
  });
}

async function getById(req, res) {
  const record = await Record.findOne({ _id: req.params.id, createdBy: req.user.id }).populate(
    "createdBy",
    "email name role"
  );
  if (!record) {
    return res.status(404).json({ message: "Record not found" });
  }
  return res.json({ record });
}

async function create(req, res) {
  const { type, amount, date, category, notes } = req.body;
  if (type !== "income" && type !== "expense") {
    return res.status(400).json({ message: "type must be income or expense" });
  }
  const num = Number(amount);
  if (!Number.isFinite(num) || num < 0) {
    return res.status(400).json({ message: "amount must be a non-negative number" });
  }
  const record = await Record.create({
    type,
    amount: num,
    date: parseDate(date) || new Date(),
    category: category || "",
    notes: notes || "",
    createdBy: req.user._id,
  });
  await record.populate("createdBy", "email name role");
  return res.status(201).json({ record });
}

async function update(req, res) {
  const record = await Record.findOne({ _id: req.params.id, createdBy: req.user.id });
  if (!record) {
    return res.status(404).json({ message: "Record not found" });
  }
  const { type, amount, date, category, notes } = req.body;
  if (type !== undefined) {
    if (type !== "income" && type !== "expense") {
      return res.status(400).json({ message: "type must be income or expense" });
    }
    record.type = type;
  }
  if (amount !== undefined) {
    const num = Number(amount);
    if (!Number.isFinite(num) || num < 0) {
      return res.status(400).json({ message: "amount must be a non-negative number" });
    }
    record.amount = num;
  }
  if (date !== undefined) {
    const d = parseDate(date);
    if (!d) {
      return res.status(400).json({ message: "Invalid date" });
    }
    record.date = d;
  }
  if (category !== undefined) record.category = category;
  if (notes !== undefined) record.notes = notes;
  await record.save();
  await record.populate("createdBy", "email name role");
  return res.json({ record });
}

async function remove(req, res) {
  const record = await Record.findOneAndDelete({ _id: req.params.id, createdBy: req.user.id });
  if (!record) {
    return res.status(404).json({ message: "Record not found" });
  }
  return res.status(204).send();
}

module.exports = { list, getById, create, update, remove };
