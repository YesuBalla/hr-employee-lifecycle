const express = require("express");
const cors = require("cors");

const requestLogger = require("./src/middleware/requestLogger");
const employeeRoutes = require("./src/routes/employee.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use(requestLogger);

app.use("/api/employees", employeeRoutes);

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
