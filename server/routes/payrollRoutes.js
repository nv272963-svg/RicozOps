const express = require("express");
const router = express.Router();

const {
    addPayroll,
    getPayroll,
    updatePayroll,
    deletePayroll
} = require("../controllers/payrollController");

const verifyToken = require("../middleware/authMiddleware");

// ================= PAYROLL ROUTES =================

router.post("/", verifyToken, addPayroll);

router.get("/", verifyToken, getPayroll);

router.put("/:id", verifyToken, updatePayroll);

router.delete("/:id", verifyToken, deletePayroll);

module.exports = router;