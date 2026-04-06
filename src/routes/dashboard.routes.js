const express = require("express");
const dashboardController = require("../controllers/dashboard.controller");
const { authenticate } = require("../middleware/auth.middleware");
const { asyncHandler } = require("../middleware/asyncHandler.middleware");

const router = express.Router();

router.use(authenticate);

/**
 * @openapi
 * /api/dashboard/summary:
 *   get:
 *     tags: [Dashboard]
 *     summary: Get dashboard summary for authenticated user
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: header
 *         name: Authorization
 *         required: true
 *         schema:
 *           type: string
 *           example: Bearer <jwt-token>
 *       - in: query
 *         name: from
 *         schema:
 *           type: string
 *           format: date-time
 *       - in: query
 *         name: to
 *         schema:
 *           type: string
 *           format: date-time
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [income, expense]
 *     responses:
 *       200:
 *         description: Dashboard summary response
 *         content:
 *           application/json:
 *             example:
 *               period:
 *                 from: null
 *                 to: null
 *               filter: null
 *               totalIncome: 10000
 *               totalExpense: 6000
 *               netBalance: 4000
 *               counts:
 *                 income: 5
 *                 expense: 12
 *               categoryTotals:
 *                 - type: expense
 *                   category: Food
 *                   total: 1200
 *                   count: 6
 *               recentTransactions:
 *                 - _id: 66116f00c1234e22d6d7a201
 *                   amount: 250
 *                   type: expense
 *                   category: Food
 *                   date: "2026-04-06T09:00:00.000Z"
 *                   notes: Grocery shopping
 *                   createdBy: 66116f00c1234e22d6d7a101
 *       400:
 *         description: Invalid query date format
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get("/summary", asyncHandler(dashboardController.summary));

module.exports = router;
