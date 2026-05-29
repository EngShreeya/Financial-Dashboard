const express = require("express");
const financialRecordController = require("../controllers/financialRecord.controller");
const { authenticate } = require("../middleware/auth.middleware");
const { authorizeRoles } = require("../middleware/authorize.middleware");
const { asyncHandler } = require("../middleware/asyncHandler.middleware");
const { validateObjectId } = require("../middleware/validateObjectId.middleware");

const router = express.Router();

router.use(authenticate);


router.get("/", asyncHandler(financialRecordController.list));


router.get("/:id", validateObjectId("id"), asyncHandler(financialRecordController.getById));


// router.post("/", authorizeRoles("admin", "analyst"), asyncHandler(financialRecordController.create));
router.post("/", asyncHandler(financialRecordController.create));

// router.patch("/:id", authorizeRoles("admin", "analyst"), validateObjectId("id"), asyncHandler(financialRecordController.update));
router.patch("/:id", validateObjectId("id"), asyncHandler(financialRecordController.update));

// router.delete("/:id", authorizeRoles("admin", "analyst"), validateObjectId("id"), asyncHandler(financialRecordController.remove));
router.delete("/:id", validateObjectId("id"), asyncHandler(financialRecordController.remove));

module.exports = router;
