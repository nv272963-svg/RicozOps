const db = require("../config/db");

console.log("PAYROLL CONTROLLER LOADED");

// ================= ADD PAYROLL =================
exports.addPayroll = async (req, res) => {

    const {
        employee_id,
        payroll_month,
        payroll_year,
        basic_salary,
        bonus,
        deduction,
        payment_date,
        payment_status,
        remarks
    } = req.body;

    try {

        const net_salary =
            Number(basic_salary) +
            Number(bonus || 0) -
            Number(deduction || 0);

        await db.execute(
            `INSERT INTO payroll
            (
                employee_id,
                payroll_month,
                payroll_year,
                basic_salary,
                bonus,
                deduction,
                net_salary,
                payment_date,
                payment_status,
                remarks
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                employee_id,
                payroll_month,
                payroll_year,
                basic_salary,
                bonus,
                deduction,
                net_salary,
                payment_date,
                payment_status,
                remarks
            ]
        );

        return res.status(201).json({
            success: true,
            message: "Payroll Added Successfully"
        });

    } catch (err) {

        console.log("ADD PAYROLL ERROR:", err);

        return res.status(500).json({
            success: false,
            error: err.message
        });

    }

};

// ================= GET PAYROLL =================
exports.getPayroll = async (req, res) => {

    try {

        const [rows] = await db.execute(`
            SELECT
                p.*,
                e.full_name,
                e.employee_id
            FROM payroll p
            LEFT JOIN employees e
            ON p.employee_id = e.id
            ORDER BY p.id DESC
        `);

        return res.status(200).json({
            success: true,
            count: rows.length,
            payroll: rows
        });

    } catch (err) {

        console.log("GET PAYROLL ERROR:", err);

        return res.status(500).json({
            success: false,
            error: err.message
        });

    }

};

// ================= UPDATE PAYROLL =================
exports.updatePayroll = async (req, res) => {

    const { id } = req.params;

    const {
        employee_id,
        payroll_month,
        payroll_year,
        basic_salary,
        bonus,
        deduction,
        payment_date,
        payment_status,
        remarks
    } = req.body;

    try {

        const net_salary =
            Number(basic_salary) +
            Number(bonus || 0) -
            Number(deduction || 0);

        await db.execute(
            `UPDATE payroll
            SET
                employee_id=?,
                payroll_month=?,
                payroll_year=?,
                basic_salary=?,
                bonus=?,
                deduction=?,
                net_salary=?,
                payment_date=?,
                payment_status=?,
                remarks=?
            WHERE id=?`,
            [
                employee_id,
                payroll_month,
                payroll_year,
                basic_salary,
                bonus,
                deduction,
                net_salary,
                payment_date,
                payment_status,
                remarks,
                id
            ]
        );

        return res.status(200).json({
            success: true,
            message: "Payroll Updated Successfully"
        });

    } catch (err) {

        console.log("UPDATE PAYROLL ERROR:", err);

        return res.status(500).json({
            success: false,
            error: err.message
        });

    }

};

// ================= DELETE PAYROLL =================
exports.deletePayroll = async (req, res) => {

    const { id } = req.params;

    try {

        await db.execute(
            "DELETE FROM payroll WHERE id=?",
            [id]
        );

        return res.status(200).json({
            success: true,
            message: "Payroll Deleted Successfully"
        });

    } catch (err) {

        console.log("DELETE PAYROLL ERROR:", err);

        return res.status(500).json({
            success: false,
            error: err.message
        });

    }

};