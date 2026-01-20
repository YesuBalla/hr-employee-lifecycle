import { useState } from "react";
import { addLifecycle } from "../api/employeeApi";

import {
    Box,
    Button,
    FormControl,
    FormHelperText,
    InputLabel,
    MenuItem,
    Select,
    TextField,
    Typography,
    CircularProgress,
    Alert,
    Stack,
} from "@mui/material";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

const EVENT_TYPES = ["HIRED", "PROMOTED", "TRANSFERRED", "EXITED"];

export default function LifecycleForm({ employeeId, onSuccess }) {
    const [eventType, setEventType] = useState("");
    const [date, setDate] = useState(null);
    const [remarks, setRemarks] = useState("");

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});

    const validate = () => {
        const errors = {};
        if (!eventType) errors.eventType = "Event type is required";
        if (!date) errors.date = "Date is required";
        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!validate()) return;

        try {
            setSubmitting(true);

            await addLifecycle(employeeId, {
                event_type: eventType,
                event_date: date.toISOString().split("T")[0], // format as YYYY-MM-DD
                remarks: remarks.trim() || undefined,
            });

            // Reset form
            setEventType("");
            setDate(null);
            setRemarks("");
            setFieldErrors({});

            onSuccess?.();
        } catch (err) {
            console.error(err);
            setError("Failed to add lifecycle event. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 2 }}>
                <Stack spacing={3}>
                    {/* Global error */}
                    {error && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                            {error}
                        </Alert>
                    )}

                    {/* Event Type */}
                    <FormControl fullWidth error={!!fieldErrors.eventType} required>
                        <InputLabel id="event-type-label">Event Type</InputLabel>
                        <Select
                            labelId="event-type-label"
                            value={eventType}
                            label="Event Type"
                            onChange={(e) => setEventType(e.target.value)}
                            disabled={submitting}
                        >
                            <MenuItem value="" disabled>
                                Select event type
                            </MenuItem>
                            {EVENT_TYPES.map((type) => (
                                <MenuItem key={type} value={type}>
                                    {type}
                                </MenuItem>
                            ))}
                        </Select>
                        {fieldErrors.eventType && (
                            <FormHelperText>{fieldErrors.eventType}</FormHelperText>
                        )}
                    </FormControl>

                    {/* Event Date - MUI DatePicker */}
                    <DatePicker
                        label="Event Date"
                        value={date}
                        onChange={(newValue) => setDate(newValue)}
                        disabled={submitting}
                        maxDate={new Date()}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                fullWidth
                                required
                                error={!!fieldErrors.date}
                                helperText={fieldErrors.date}
                            />
                        )}
                    />

                    {/* Remarks */}
                    <TextField
                        fullWidth
                        label="Remarks"
                        multiline
                        rows={3}
                        placeholder="Optional notes or additional context..."
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                        disabled={submitting}
                        variant="outlined"
                    />

                    {/* Submit */}
                    <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            disabled={submitting || !eventType || !date}
                            sx={{ minWidth: 140 }}
                        >
                            {submitting ? (
                                <>
                                    <CircularProgress size={20} color="inherit" sx={{ mr: 1 }} />
                                    Adding...
                                </>
                            ) : (
                                "Add Event"
                            )}
                        </Button>
                    </Box>
                </Stack>
            </Box>
        </LocalizationProvider>
    );
}