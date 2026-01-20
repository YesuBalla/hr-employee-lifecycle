import { useEffect, useState } from "react";
import { getEmployees } from "../api/employeeApi";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
    Box,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TablePagination,
    Typography,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    CircularProgress,
    Chip,
    Divider,
    Stack,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";

export default function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [departments, setDepartments] = useState([]);

    const [status, setStatus] = useState("");
    const [department, setDepartment] = useState("");
    const [search, setSearch] = useState("");

    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(50);
    const [totalCount, setTotalCount] = useState(0);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        loadDepartments();
    }, []);

    useEffect(() => {
        loadEmployees();
    }, [status, department, search, page, rowsPerPage]);

    const loadDepartments = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/employees/meta/departments");
            setDepartments(res.data || []);
        } catch (err) {
            console.error("Failed to load departments", err);
        }
    };

    const loadEmployees = async () => {
        try {
            setLoading(true);

            const params = {
                page: page + 1,
                limit: rowsPerPage,
            };
            if (status) params.status = status;
            if (department) params.department = department;
            if (search.trim()) params.search = search.trim();

            const res = await getEmployees(params);

            setEmployees(res.data.data || []);
            setTotalCount(res.data.pagination?.total || res.data.pagination?.totalRecords || res.data.data.length);
        } catch (err) {
            console.error("Failed to load employees", err);
            alert("Failed to load employees. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const getStatusColor = (status) => {
        switch (status?.toUpperCase()) {
            case "ACTIVE":
                return "success";
            case "INACTIVE":
                return "error";
            default:
                return "default";
        }
    };

    return (
        <Box
            sx={{
                height: "100vh",
                width: "100vw",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                backgroundColor: "background.default",
            }}
        >
            {/* Header area */}
            <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, pb: 2 }}>
                <Typography
                    variant="h4"
                    component="h1"
                    align="center"
                    fontWeight={700}
                    gutterBottom
                >
                    Employees
                </Typography>

                <Paper
                    elevation={2}
                    sx={{
                        p: { xs: 2, sm: 3 },
                        borderRadius: 2,
                        backgroundColor: "background.paper",
                    }}
                >
                    <Stack
                        direction={{ xs: "column", md: "row" }}
                        spacing={{ xs: 2, md: 3 }}
                        alignItems={{ md: "flex-end" }}
                        justifyContent="center"
                        useFlexGap
                        sx={{ flexWrap: "wrap" }}
                    >
                        <FormControl sx={{ minWidth: { xs: "100%", md: 160 } }} size="small">
                            <InputLabel id="status-label">Status</InputLabel>
                            <Select
                                labelId="status-label"
                                value={status}
                                label="Status"
                                onChange={(e) => {
                                    setStatus(e.target.value);
                                    setPage(0);
                                }}
                            >
                                <MenuItem value="">All</MenuItem>
                                <MenuItem value="ACTIVE">Active</MenuItem>
                                <MenuItem value="INACTIVE">Inactive</MenuItem>
                            </Select>
                        </FormControl>

                        <FormControl sx={{ minWidth: { xs: "100%", md: 180 } }} size="small">
                            <InputLabel id="dept-label">Department</InputLabel>
                            <Select
                                labelId="dept-label"
                                value={department}
                                label="Department"
                                onChange={(e) => {
                                    setDepartment(e.target.value);
                                    setPage(0);
                                }}
                            >
                                <MenuItem value="">All</MenuItem>
                                {departments.map((d) => (
                                    <MenuItem key={d} value={d}>
                                        {d}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>

                        <TextField
                            size="small"
                            label="Search by name"
                            placeholder="Employee name..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setPage(0);
                            }}
                            InputProps={{
                                startAdornment: <SearchIcon sx={{ mr: 1, color: "action.active" }} />,
                            }}
                            sx={{
                                flexGrow: 1,
                                minWidth: { xs: "100%", md: 300 },
                            }}
                        />
                    </Stack>
                </Paper>
            </Box>

            {/* Table area */}
            <Box
                sx={{
                    flex: 1,
                    overflow: "hidden",
                    mx: 0,
                    px: { xs: 1, sm: 2, md: 4 },
                }}
            >
                <Paper
                    elevation={3}
                    sx={{
                        height: "100%",
                        borderRadius: 2,
                        overflow: "hidden",
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    <TableContainer
                        sx={{
                            flex: 1,
                            maxHeight: "calc(100vh - 220px)",
                            overflow: "auto",
                        }}
                    >
                        <Table stickyHeader aria-label="employee table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: "background.paper" }}>
                                    <TableCell sx={{ fontWeight: 600, minWidth: 120 }}>Code</TableCell>
                                    <TableCell sx={{ fontWeight: 600, minWidth: 220 }}>Name</TableCell>
                                    <TableCell sx={{ fontWeight: 600, minWidth: 140 }}>Department</TableCell>
                                    <TableCell sx={{ fontWeight: 600, minWidth: 100 }}>Status</TableCell>
                                </TableRow>
                            </TableHead>

                            <TableBody>
                                {loading ? (
                                    <TableRow>
                                        <TableCell colSpan={4} align="center" sx={{ py: 10 }}>
                                            <CircularProgress size={50} />
                                            <Typography variant="body1" color="text.secondary" mt={2}>
                                                Loading employees...
                                            </Typography>
                                        </TableCell>
                                    </TableRow>
                                ) : employees.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={4} align="center" sx={{ py: 10 }}>
                                            <Typography variant="h6" color="text.secondary">
                                                No employees found matching your filters.
                                            </Typography>
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    employees.map((employee) => (
                                        <TableRow
                                            key={employee.id}
                                            hover
                                            sx={{ cursor: "pointer" }}
                                            onClick={() => navigate(`/employees/${employee.id}`)}
                                        >
                                            <TableCell>{employee.employee_code}</TableCell>
                                            <TableCell>{employee.full_name}</TableCell>
                                            <TableCell>{employee.department || "—"}</TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={employee.status || "Unknown"}
                                                    color={getStatusColor(employee.status)}
                                                    size="small"
                                                    variant="outlined"
                                                />
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    <Divider />

                    <TablePagination
                        rowsPerPageOptions={[25, 50, 100]}
                        component="div"
                        count={totalCount}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                        labelRowsPerPage="Rows per page:"
                        sx={{ borderTop: "1px solid", borderColor: "divider" }}
                    />
                </Paper>
            </Box>
        </Box>
    );
}