const db = require("../config/database");

// GET employees (with filters)
exports.getEmployees = (req, res) => {
    const { status, department, search } = req.query;

    // Pagination defaults
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 50, 100); // hard cap
    const offset = (page - 1) * limit;

    let baseQuery = `
    FROM employees
    WHERE 1=1
  `;
    const params = [];

    if (status) {
        baseQuery += " AND status = ?";
        params.push(status);
    }

    if (department) {
        baseQuery += " AND department = ?";
        params.push(department);
    }

    if (search) {
        baseQuery += " AND full_name LIKE ?";
        params.push(`%${search}%`);
    }


    // Get total count (for page numbers)
    db.get(
        `SELECT COUNT(*) as total ${baseQuery}`,
        params,
        (countErr, countResult) => {
            if (countErr) {
                return res.status(500).json({ message: "DB error (count)" });
            }

            const total = countResult.total;

            // Get paginated data
            db.all(
                `
        SELECT id, employee_code, full_name, department, status, hire_date
        ${baseQuery}
        ORDER BY id
        LIMIT ? OFFSET ?
        `,
                [...params, limit, offset],
                (dataErr, rows) => {
                    if (dataErr) {
                        return res.status(500).json({ message: "DB error (data)" });
                    }

                    res.json({
                        data: rows,
                        pagination: {
                            page,
                            limit,
                            total,
                            totalPages: Math.ceil(total / limit)
                        }
                    });
                }
            );
        }
    );
};


// GET single employee
exports.getEmployeeById = (req, res) => {
    db.get(
        `
    SELECT id, employee_code, full_name, department, status, hire_date
    FROM employees
    WHERE id = ?
    `,
        [req.params.id],
        (err, row) => {
            if (err) return res.status(500).json({ message: "DB error" });
            if (!row) return res.status(404).json({ message: "Employee not found" });
            res.json(row);
        }
    );
};

// GET lifecycle history
exports.getLifecycle = (req, res) => {
    db.all(
        `
    SELECT event_type, event_date, remarks
    FROM employee_lifecycle_events
    WHERE employee_id = ?
    ORDER BY event_date DESC
    `,
        [req.params.id],
        (err, rows) => {
            if (err) return res.status(500).json({ message: "DB error" });
            res.json(rows);
        }
    );
};

// ADD lifecycle event
exports.addLifecycle = (req, res) => {
    const { event_type, event_date, remarks } = req.body;
    const employeeId = req.params.id;

    if (!event_type || !event_date) {
        return res.status(400).json({ message: "Invalid payload" });
    }

    db.run(
        `
    INSERT INTO employee_lifecycle_events
    (employee_id, event_type, event_date, remarks)
    VALUES (?, ?, ?, ?)
    `,
        [employeeId, event_type, event_date, remarks],
        function (err) {
            if (err) return res.status(500).json({ message: "Insert failed" });

            // Business rule: EXITED → INACTIVE
            if (event_type === "EXITED") {
                db.run(
                    `UPDATE employees SET status = 'INACTIVE' WHERE id = ?`,
                    [employeeId]
                );
            }

            res.json({ success: true });
        }
    );
};

exports.getDepartments = (req, res) => {
    db.all(
        `
    SELECT DISTINCT department
    FROM employees
    ORDER BY department ASC
    `,
        [],
        (err, rows) => {
            if (err) {
                return res.status(500).json({ message: "DB error" });
            }

            res.json(rows.map(r => r.department));
        }
    );
};

