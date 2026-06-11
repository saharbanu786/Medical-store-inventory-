const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/authMiddleware");
const { getUsers, createPharmacist, deleteUser } = require("../controllers/userCon");

router.get("/", protect, admin, getUsers);
router.post("/", protect, admin, createPharmacist);
router.delete("/:id", protect, admin, deleteUser);

module.exports = router;
