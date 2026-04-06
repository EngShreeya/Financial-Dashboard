const Record = require("../models/Record.model");

function parseDate(value) {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

function buildDateFilter(from, to) {
  const fromD = parseDate(from);
  const toD = parseDate(to);
  if (!fromD && !toD) return {};
  const range = {};
  if (fromD) range.$gte = fromD;
  if (toD) range.$lte = toD;
  return { date: range };
}

function buildMatch(from, to, type, userId) {
  const match = { ...buildDateFilter(from, to), createdBy: userId };
  if (type === "income" || type === "expense") {
    match.type = type;
  }
  return match;
}


async function summary(req, res) {
  try {
    const { from, to, type } = req.query;
    if (from && !parseDate(from)) {
      return res.status(400).json({ message: "Invalid from date. Use a valid date format" });
    }
    if (to && !parseDate(to)) {
      return res.status(400).json({ message: "Invalid to date. Use a valid date format" });
    }
    const match = buildMatch(from, to, type, req.user.id);

    const [facetResult] = await Record.aggregate([
      { $match: match },
      {
        $facet: {
          byType: [
            {
              $group: {
                _id: "$type",
                total: { $sum: "$amount" },
                count: { $sum: 1 },
              },
            },
          ],
          categoryTotals: [
            {
              $group: {
                _id: {
                  type: "$type",
                  category: {
                    $cond: [
                      {
                        $or: [
                          { $eq: ["$category", null] },
                          { $eq: ["$category", ""] },
                        ],
                      },
                      "uncategorized",
                      "$category",
                    ],
                  },
                },
                total: { $sum: "$amount" },
                count: { $sum: 1 },
              },
            },
            { $sort: { total: -1 } },
            {
              $project: {
                _id: 0,
                type: "$_id.type",
                category: "$_id.category",
                total: 1,
                count: 1,
              },
            },
          ],
          recentTransactions: [
            { $sort: { date: -1 } },
            { $limit: 5 },
            {
              $project: {
                _id: 1,
                amount: 1,
                type: 1,
                category: 1,
                date: 1,
                notes: 1,
                createdBy: 1,
              },
            },
          ],
        },
      },
    ]);

    const incomeRow = facetResult.byType.find((r) => r._id === "income");
    const expenseRow = facetResult.byType.find((r) => r._id === "expense");

    const totalIncome = incomeRow ? incomeRow.total : 0;
    const totalExpense = expenseRow ? expenseRow.total : 0;
    const netBalance = totalIncome - totalExpense;

    return res.json({
      period: { from: from || null, to: to || null },
      filter: type === "income" || type === "expense" ? { type } : null,
      totalIncome,
      totalExpense,
      netBalance,
      counts: {
        income: incomeRow ? incomeRow.count : 0,
        expense: expenseRow ? expenseRow.count : 0,
      },
      categoryTotals: facetResult.categoryTotals,
      recentTransactions: facetResult.recentTransactions,
    });
  } catch {
    return res.status(500).json({ message: "Failed to load dashboard summary" });
  }
}

module.exports = { summary };
