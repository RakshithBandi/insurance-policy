import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  useTheme,
  alpha
} from '@mui/material';
import {
  Schedule as ScheduleIcon,
  Phone as PhoneIcon,
  CheckCircle as DoneIcon,
  Cancel as MissedIcon,
  AccessTime as PendingIcon,
  Add as AddIcon
} from '@mui/icons-material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';

const CallScheduling = () => {
  const theme = useTheme();
  
  // Form state
  const [formData, setFormData] = useState({
    customerName: '',
    phoneNumber: '',
    scheduledDate: null,
    scheduledTime: null,
    notes: ''
  });

  // Scheduled calls state
  const [scheduledCalls, setScheduledCalls] = useState([]);

  // Initialize with mock data
  useEffect(() => {
    const mockCalls = [
      {
        id: 1,
        customerName: 'Rajesh Sharma',
        phoneNumber: '+91-9876543210',
        scheduledDate: '2024-01-25',
        scheduledTime: '10:30',
        notes: 'Follow up on policy renewal',
        status: 'Pending',
        createdAt: '2024-01-24'
      },
      {
        id: 2,
        customerName: 'Priya Verma',
        phoneNumber: '+91-9876543211',
        scheduledDate: '2024-01-23',
        scheduledTime: '14:00',
        notes: 'Discuss new health insurance options',
        status: 'Done',
        createdAt: '2024-01-22'
      },
      {
        id: 3,
        customerName: 'Vikram Singh',
        phoneNumber: '+91-9876543212',
        scheduledDate: '2024-01-22',
        scheduledTime: '16:30',
        notes: 'Vehicle insurance claim discussion',
        status: 'Missed',
        createdAt: '2024-01-21'
      }
    ];
    setScheduledCalls(mockCalls);
  }, []);

  // Auto-update missed calls
  useEffect(() => {
    const checkMissedCalls = () => {
      const now = new Date();
      setScheduledCalls(prevCalls =>
        prevCalls.map(call => {
          if (call.status === 'Pending') {
            const scheduledDateTime = new Date(`${call.scheduledDate}T${call.scheduledTime}`);
            if (now > scheduledDateTime) {
              return { ...call, status: 'Missed' };
            }
          }
          return call;
        })
      );
    };

    // Check every minute
    const interval = setInterval(checkMissedCalls, 60000);
    checkMissedCalls(); // Initial check

    return () => clearInterval(interval);
  }, []);

  // Handle form submission
  const handleScheduleCall = () => {
    if (!formData.customerName || !formData.phoneNumber || !formData.scheduledDate || !formData.scheduledTime) {
      alert('Please fill in all required fields');
      return;
    }

    const newCall = {
      id: scheduledCalls.length + 1,
      customerName: formData.customerName,
      phoneNumber: formData.phoneNumber,
      scheduledDate: formData.scheduledDate.toISOString().split('T')[0],
      scheduledTime: formData.scheduledTime.toTimeString().slice(0, 5),
      notes: formData.notes,
      status: 'Pending',
      createdAt: new Date().toISOString().split('T')[0]
    };

    setScheduledCalls([...scheduledCalls, newCall]);
    setFormData({
      customerName: '',
      phoneNumber: '',
      scheduledDate: null,
      scheduledTime: null,
      notes: ''
    });
  };

  // Handle status updates
  const handleStatusUpdate = (id, newStatus) => {
    setScheduledCalls(prevCalls =>
      prevCalls.map(call =>
        call.id === id ? { ...call, status: newStatus } : call
      )
    );
  };

  // Get status color and icon
  const getStatusDisplay = (status) => {
    switch (status) {
      case 'Done':
        return {
          color: 'success',
          icon: '🟢',
          bgColor: alpha(theme.palette.success.main, 0.1)
        };
      case 'Pending':
        return {
          color: 'warning',
          icon: '🟡',
          bgColor: alpha(theme.palette.warning.main, 0.1)
        };
      case 'Missed':
        return {
          color: 'error',
          icon: '🔴',
          bgColor: alpha(theme.palette.error.main, 0.1)
        };
      default:
        return {
          color: 'default',
          icon: '⚪',
          bgColor: alpha(theme.palette.grey[500], 0.1)
        };
    }
  };

  // Get statistics
  const getStats = () => {
    const total = scheduledCalls.length;
    const pending = scheduledCalls.filter(c => c.status === 'Pending').length;
    const done = scheduledCalls.filter(c => c.status === 'Done').length;
    const missed = scheduledCalls.filter(c => c.status === 'Missed').length;
    return { total, pending, done, missed };
  };

  const stats = getStats();

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box sx={{ p: 3 }}>
        {/* Header */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h4" fontWeight="600" gutterBottom>
            Call Scheduling
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Schedule and manage customer calls with automatic status tracking
          </Typography>
        </Box>

        {/* Statistics Cards */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h4" fontWeight="600" color="primary">
                  {stats.total}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Calls
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h4" fontWeight="600" color="warning.main">
                  {stats.pending}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Pending
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h4" fontWeight="600" color="success.main">
                  {stats.done}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Completed
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h4" fontWeight="600" color="error.main">
                  {stats.missed}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Missed
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Call Schedule Form */}
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
              <ScheduleIcon color="primary" />
              <Typography variant="h6" fontWeight="600">
                Schedule New Call
              </Typography>
            </Box>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Customer Name"
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  placeholder="+91-XXXXXXXXXX"
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DatePicker
                  label="Scheduled Date"
                  value={formData.scheduledDate}
                  onChange={(newValue) => setFormData({ ...formData, scheduledDate: newValue })}
                  renderInput={(params) => <TextField {...params} fullWidth required />}
                  minDate={new Date()}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TimePicker
                  label="Scheduled Time"
                  value={formData.scheduledTime}
                  onChange={(newValue) => setFormData({ ...formData, scheduledTime: newValue })}
                  renderInput={(params) => <TextField {...params} fullWidth required />}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Notes (Reason for Call)"
                  multiline
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Enter the reason for this call..."
                />
              </Grid>
              <Grid item xs={12}>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={handleScheduleCall}
                  sx={{
                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                  }}
                >
                  Schedule Call
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Scheduled Calls Table */}
        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight="600" gutterBottom>
              Scheduled Calls
            </Typography>

            <TableContainer component={Paper} elevation={0}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Customer Name</TableCell>
                    <TableCell>Phone</TableCell>
                    <TableCell>Scheduled Date & Time</TableCell>
                    <TableCell>Notes</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {scheduledCalls.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} align="center">
                        <Box sx={{ py: 3 }}>
                          <PhoneIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                          <Typography variant="h6" color="text.secondary" gutterBottom>
                            No Scheduled Calls
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Schedule your first call using the form above
                          </Typography>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ) : (
                    scheduledCalls.map((call) => {
                      const statusDisplay = getStatusDisplay(call.status);
                      return (
                        <TableRow key={call.id} hover>
                          <TableCell>
                            <Typography variant="body2" fontWeight="500">
                              {call.customerName}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {call.phoneNumber}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Box>
                              <Typography variant="body2" fontWeight="500">
                                {new Date(call.scheduledDate).toLocaleDateString()}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {call.scheduledTime}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" color="text.secondary">
                              {call.notes || 'No notes'}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={`${statusDisplay.icon} ${call.status}`}
                              size="small"
                              color={statusDisplay.color}
                              sx={{
                                backgroundColor: statusDisplay.bgColor,
                                fontWeight: 600
                              }}
                            />
                          </TableCell>
                          <TableCell align="center">
                            {call.status === 'Pending' && (
                              <Box sx={{ display: 'flex', gap: 1 }}>
                                <IconButton
                                  size="small"
                                  onClick={() => handleStatusUpdate(call.id, 'Done')}
                                  sx={{ color: theme.palette.success.main }}
                                >
                                  <DoneIcon />
                                </IconButton>
                                <IconButton
                                  size="small"
                                  onClick={() => handleStatusUpdate(call.id, 'Missed')}
                                  sx={{ color: theme.palette.error.main }}
                                >
                                  <MissedIcon />
                                </IconButton>
                              </Box>
                            )}
                            {call.status !== 'Pending' && (
                              <Typography variant="caption" color="text.secondary">
                                {call.status}
                              </Typography>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Box>
    </LocalizationProvider>
  );
};

export default CallScheduling;