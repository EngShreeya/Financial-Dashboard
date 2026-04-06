const express = require("express");
const userController = require("../controllers/user.controller");
const { authenticate } = require("../middleware/auth.middleware");
const { authorizeRoles } = require("../middleware/authorize.middleware");
const { asyncHandler } = require("../middleware/asyncHandler.middleware");
const { validateObjectId } = require("../middleware/validateObjectId.middleware");

const router = express.Router();

router.use(authenticate);

/**
 * @openapi
 * /api/users:
 *   get:
 *     tags: [Users]
 *     summary: Get all users (admin only)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: header
 *         name: Authorization
 *         required: true
 *         schema:
 *           type: string
 *           example: Bearer <jwt-token>
 *     responses:
 *       200:
 *         description: Users list
 *         content:
 *           application/json:
 *             example:
 *               users:
 *                 - _id: 66116f00c1234e22d6d7a101
 *                   name: Admin User
 *                   email: admin@example.com
 *                   role: admin
 *                   status: active
 *       403:
 *         description: Forbidden
 */
router.get("/", authorizeRoles("admin"), asyncHandler(userController.list));

/**
 * @openapi
 * /api/users/{id}:
 *   get:
 *     tags: [Users]
 *     summary: Get single user by id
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
 *         example: 66116f00c1234e22d6d7a101
 *     responses:
 *       200:
 *         description: User found
 *         content:
 *           application/json:
 *             example:
 *               user:
 *                 _id: 66116f00c1234e22d6d7a101
 *                 name: John Doe
 *                 email: user@example.com
 *                 role: viewer
 *                 status: active
 *       400:
 *         description: Invalid id format
 *       403:
 *         description: Forbidden
 *       404:
 *         description: User not found
 */
router.get("/:id", validateObjectId("id"), asyncHandler(userController.getById));

/**
 * @openapi
 * /api/users/{id}:
 *   patch:
 *     tags: [Users]
 *     summary: Update user profile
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
 *               name:
 *                 type: string
 *                 example: Updated Name
 *               email:
 *                 type: string
 *                 format: email
 *                 example: updated@example.com
 *               status:
 *                 type: string
 *                 enum: [active, inactive]
 *                 example: active
 *     responses:
 *       200:
 *         description: User updated
 *         content:
 *           application/json:
 *             example:
 *               user:
 *                 _id: 66116f00c1234e22d6d7a101
 *                 name: Updated Name
 *                 email: updated@example.com
 *                 role: viewer
 *                 status: active
 *       400:
 *         description: Validation error / invalid id
 *       403:
 *         description: Forbidden
 *       404:
 *         description: User not found
 */
router.patch("/:id", validateObjectId("id"), asyncHandler(userController.updateProfile));

/**
 * @openapi
 * /api/users/{id}/role:
 *   patch:
 *     tags: [Users]
 *     summary: Update user role (admin only)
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
 *             required: [role]
 *             properties:
 *               role:
 *                 type: string
 *                 enum: [admin, analyst, viewer]
 *                 example: analyst
 *     responses:
 *       200:
 *         description: Role updated
 *         content:
 *           application/json:
 *             example:
 *               user:
 *                 _id: 66116f00c1234e22d6d7a101
 *                 name: Analyst User
 *                 email: analyst@example.com
 *                 role: analyst
 *                 status: active
 *       400:
 *         description: Invalid role / invalid id
 *       403:
 *         description: Forbidden
 *       404:
 *         description: User not found
 */
router.patch("/:id/role", authorizeRoles("admin"), validateObjectId("id"), asyncHandler(userController.updateRole));

module.exports = router;
