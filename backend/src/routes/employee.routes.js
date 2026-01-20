const express = require("express");
const router = express.Router();

const controller = require("../controllers/employee.controller");

router.get("/", controller.getEmployees);
router.get("/meta/departments", controller.getDepartments);
router.get("/:id", controller.getEmployeeById);

router.get("/:id/lifecycle", controller.getLifecycle);
router.post("/:id/lifecycle", controller.addLifecycle);

module.exports = router;
