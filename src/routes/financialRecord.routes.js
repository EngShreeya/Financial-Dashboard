const express = require("express");
const financialRecordController = require("../controllers/financialRecord.controller");
const { authenticate } = require("../middleware/auth.middleware");
const { authorizeRoles } = require("../middleware/authorize.middleware");
const { asyncHandler } = require("../middleware/asyncHandler.middleware");
const { validateObjectId } = require("../middleware/validateObjectId.middleware");

const router = express.Router();

router.use(authenticate);

/**
 * @openapi
 * /api/financial-records:
 *   get:
 *     tags: [Financial Records]
 *     summary: Get paginated financial records for authenticated user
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
 *         name: type
 *         schema:
 *           type: string
 *           enum: [income, expense]
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date-time
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date-time
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           example: 10
 *     responses:
 *       200:
 *         description: Paginated records
 *         content:
 *           application/json:
 *             example:
 *               records:
 *                 - _id: 66116f00c1234e22d6d7a201
 *                   amount: 1500
 *                   type: income
 *                   category: Salary
 *                   date: "2026-04-01T10:00:00.000Z"
 *                   notes: Monthly salary
 *               pagination:
 *                 page: 1
 *                 limit: 10
 *                 total: 24
 *                 totalPages: 3
 *       400:
 *         description: Invalid query params
 *       401:
 *         description: Unauthorized
 */
router.get("/", asyncHandler(financialRecordController.list));

/**
 * @openapi
 * /api/financial-records/{id}:
 *   get:
 *     tags: [Financial Records]
 *     summary: Get single financial record by id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: header
 *         name: Authorization
 *         required: true
 *         schema:
 *           type: string
 *           example: Bearer <jwt-token>
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Record found
 *       400:
 *         description: Invalid id format
 *       404:
 *         description: Record not found
 */
router.get("/:id", validateObjectId("id"), asyncHandler(financialRecordController.getById));

/**
 * @openapi
 * /api/financial-records:
 *   post:
 *     tags: [Financial Records]
 *     summary: Create financial record (admin or analyst)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: header
 *         name: Authorization
 *         required: true
 *         schema:
 *           type: string
 *           example: Bearer <jwt-token>
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [amount, type]
 *             properties:
 *               amount:
 *                 type: number
 *                 example: 250
 *               type:
 *                 type: string
 *                 enum: [income, expense]
 *               category:
 *                 type: string
 *                 example: Food
 *               date:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-04-06T09:00:00.000Z"
 *               notes:
 *                 type: string
 *                 example: Grocery shopping
 *     responses:
 *       201:
 *         description: Record created
 *         content:
 *           application/json:
 *             example:
 *               record:
 *                 _id: 66116f00c1234e22d6d7a201
 *                 amount: 250
 *                 type: expense
 *                 category: Food
 *                 date: "2026-04-06T09:00:00.000Z"
 *                 notes: Grocery shopping
 *       400:
 *         description: Validation error
 *       403:
 *         description: Forbidden
 */
router.post("/", authorizeRoles("admin", "analyst"), asyncHandler(financialRecordController.create));

/**
 * @openapi
 * /api/financial-records/{id}:
 *   patch:
 *     tags: [Financial Records]
 *     summary: Update financial record (admin or analyst)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: header
 *         name: Authorization
 *         required: true
 *         schema:
 *           type: string
 *           example: Bearer <jwt-token>
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               amount:
 *                 type: number
 *               type:
 *                 type: string
 *                 enum: [income, expense]
 *               category:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date-time
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Record updated
 *       400:
 *         description: Validation error / invalid id
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Record not found
 */
router.patch("/:id", authorizeRoles("admin", "analyst"), validateObjectId("id"), asyncHandler(financialRecordController.update));

/**
 * @openapi
 * /api/financial-records/{id}:
 *   delete:
 *     tags: [Financial Records]
 *     summary: Delete financial record (admin or analyst)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: header
 *         name: Authorization
 *         required: true
 *         schema:
 *           type: string
 *           example: Bearer <jwt-token>
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Record deleted
 *       400:
 *         description: Invalid id format
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Record not found
 */
router.delete("/:id", authorizeRoles("admin", "analyst"), validateObjectId("id"), asyncHandler(financialRecordController.remove));

module.exports = router;
