import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getEmployee, getLifecycle } from "../api/employeeApi";
import LifecycleForm from "../components/LifecycleForm";

// MUI Imports
import {
    Box,
    Paper,
    Typography,
    CircularProgress,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    Divider,
    IconButton,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import TimelineIcon from "@mui/icons-material/Timeline";

export default function EmployeeDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [employee, setEmployee] = useState(null);
    const [lifecycle, setLifecycle] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadData = async () => {
        try {
            setLoading(true);
            setError("");

            const [empRes, lifeRes] = await Promise.all([
                getEmployee(id),
                getLifecycle(id),
            ]);

            setEmployee(empRes.data);
            setLifecycle(lifeRes.data || []);
        } catch {
            setError("Failed to load employee details.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) loadData();
    }, [id]);

    const statusColor =
        employee?.status === "ACTIVE"
            ? "success"
            : employee?.status === "INACTIVE"
                ? "error"
                : "default";

    if (loading) {
        return (
            <Box
                sx={{
                    width: "100vw",
                    height: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: "background.default",
                }}
            >
                <CircularProgress size={56} />
            </Box>
        );
    }

    if (!employee) return null;

    return (
        <Box
            sx={{
                width: "100vw",
                height: "100vh",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                bgcolor: "background.default",
            }}
        >
            {/* Header */}
            <Box
                sx={{
                    px: { xs: 2, md: 4 },
                    py: 2,
                    borderBottom: 1,
                    borderColor: "divider",
                    bgcolor: "background.paper",
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    flexShrink: 0,
                }}
            >
                <IconButton onClick={() => navigate(-1)} color="inherit">
                    <ArrowBackIcon />
                </IconButton>

                <Typography variant="h5" fontWeight={700} sx={{ flexGrow: 1 }} noWrap>
                    {employee.full_name}
                </Typography>

                <Chip
                    label={employee.status}
                    color={statusColor}
                    sx={{ fontWeight: 600, minWidth: 100 }}
                />
            </Box>

            {/* Meta Row */}
            <Box
                sx={{
                    px: { xs: 2, md: 4 },
                    py: 2,
                    borderBottom: 1,
                    borderColor: "divider",
                    display: "flex",
                    justifyContent: "center",
                    gap: { xs: 3, md: 6 },
                    flexWrap: "wrap",
                    bgcolor: "background.paper",
                    flexShrink: 0,
                }}
            >
                <Typography variant="body1">
                    <strong>Code:</strong> {employee.employee_code}
                </Typography>
                <Typography variant="body1">
                    <strong>Department:</strong> {employee.department || "—"}
                </Typography>
                <Typography variant="body1">
                    <strong>Hire Date:</strong> {employee.hire_date || "—"}
                </Typography>
            </Box>

            {/* Main Content */}
            <Box
                sx={{
                    flex: 1,
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    gap: 3,
                    p: { xs: 2, md: 3 },
                }}
            >
                {/* Lifecycle History – 60% */}
                <Box
                    sx={{
                        flexBasis: { md: "60%" },
                        flexGrow: 1,
                        minWidth: 0,
                        display: "flex",
                    }}
                >
                    <Paper
                        elevation={2}
                        sx={{
                            width: "100%",
                            display: "flex",
                            flexDirection: "column",
                            overflow: "hidden",
                            borderRadius: 2,
                        }}
                    >
                        <Box
                            sx={{
                                px: 3,
                                py: 2,
                                borderBottom: 1,
                                borderColor: "divider",
                                bgcolor: "grey.50",
                                display: "flex",
                                alignItems: "center",
                                gap: 1.5,
                            }}
                        >
                            <TimelineIcon fontSize="small" color="primary" />
                            <Typography variant="h6" fontWeight={600}>
                                Lifecycle History
                            </Typography>
                        </Box>

                        <TableContainer sx={{ flex: 1, overflowY: "auto" }}>
                            <Table stickyHeader size="small">
                                <TableHead>
                                    <TableRow>
                                        <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                                        <TableCell sx={{ fontWeight: 600 }}>Event</TableCell>
                                        <TableCell sx={{ fontWeight: 600 }}>Remarks</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {lifecycle.map((e, i) => (
                                        <TableRow key={i} hover>
                                            <TableCell>{e.event_date}</TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={e.event_type}
                                                    size="small"
                                                    color="primary"
                                                    variant="outlined"
                                                />
                                            </TableCell>
                                            <TableCell>{e.remarks || "—"}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Paper>
                </Box>

                {/* Add Lifecycle Event – 40% */}
                <Box
                    sx={{
                        flexBasis: { md: "40%" },
                        flexGrow: 1,
                        minWidth: 0,
                        display: "flex",
                    }}
                >
                    <Paper
                        elevation={2}
                        sx={{
                            width: "100%",
                            p: { xs: 2.5, md: 3.5 },
                            borderRadius: 2,
                            display: "flex",
                            flexDirection: "column",
                        }}
                    >
                        <Typography variant="h6" fontWeight={600} gutterBottom>
                            Add Lifecycle Event
                        </Typography>
                        <Divider sx={{ mb: 3 }} />
                        <Box sx={{ flex: 1 }}>
                            <LifecycleForm employeeId={id} onSuccess={loadData} />
                        </Box>
                    </Paper>
                </Box>
            </Box>
        </Box>
    );
}
