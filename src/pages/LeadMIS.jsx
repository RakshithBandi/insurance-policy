import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  TextField,
  MenuItem,
  Paper,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  useTheme,
  alpha,
  Tab,
  Tabs,
  Stack,
  FormControl,
  InputLabel,
  Select,
  OutlinedInput,
  Checkbox,
  ListItemText
} from '@mui/material';
import {
  Download as DownloadIcon,
  PictureAsPdf as PdfIcon,
  Assessment as AssessmentIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  People as PeopleIcon,
  AttachMoney as AttachMoneyIcon,
  DateRange as DateRangeIcon,
  FilterList as FilterIcon,
  BarChart as BarChartIcon,
  PieChart as PieChartIcon,
  ShowChart as ShowChartIcon
} from '@mui/icons-material';
import { BarChart, Bar, PieChart, Pie, LineChart, Line, Cell, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer } from 'recharts';

const LeadMIS = () => {
  const theme = useTheme();
  const [currentTab, setCurrentTab] = useState(0);
  const [dateRange, setDateRange] = useState('thisMonth');
  const [selectedAgents, setSelectedAgents] = useState([]);
  const [selectedSources, setSelectedSources] = useState([]);
  const [selectedStatuses, setSelectedStatuses] = useState([]);

  // Sample data for charts
  const leadsByStatusData = [
    { name: 'New Leads', value: 45, color: theme.palette.info.main },
    { name: 'Contacted', value: 32, color: theme.palette.primary.main },
    { name: 'Qualified', value: 28, color: theme.palette.success.main },
    { name: 'Proposal Sent', value: 15, color: theme.palette.warning.main },
    { name: 'Closed Won', value: 12, color: theme.palette.success.dark },
    { name: 'Closed Lost', value: 18, color: theme.palette.error.main }
  ];

  const leadsBySourceData = [
    { name: 'Website', value: 65 },
    { name: 'Referral', value: 45 },
    { name: 'Direct', value: 30 },
    { name: 'Social Media', value: 25 },
    { name: 'Others', value: 15 }
  ];

  const leadsTrendData = [
    { month: 'Jan', leads: 45, converted: 12 },
    { month: 'Feb', leads: 52, converted: 15 },
    { month: 'Mar', leads: 48, converted: 14 },
    { month: 'Apr', leads: 61, converted: 18 },
    { month: 'May', leads: 55, converted: 16 },
    { month: 'Jun', leads: 67, converted: 22 }
  ];

  const conversionByPolicyType = [
    { type: 'Health', total: 85, converted: 28, rate: 32.9 },
    { type: 'Motor', total: 72, converted: 24, rate: 33.3 },
    { type: 'Life', total: 48, converted: 18, rate: 37.5 },
    { type: 'Travel', total: 35, converted: 10, rate: 28.6 },
    { type: 'Home', total: 20, converted: 6, rate: 30.0 }
  ];

  const agentPerformanceData = [
    { name: 'Priya Patel', leads: 45, converted: 15, revenue: 850000, conversionRate: 33.3 },
    { name: 'Rahul Kumar', leads: 38, converted: 12, revenue: 720000, conversionRate: 31.6 },
    { name: 'Sarah Johnson', leads: 42, converted: 18, revenue: 980000, conversionRate: 42.9 },
    { name: 'Amit Sharma', leads: 35, converted: 10, revenue: 650000, conversionRate: 28.6 },
    { name: 'Kavita Reddy', leads: 30, converted: 11, revenue: 720000, conversionRate: 36.7 }
  ];

  const agents = ['Priya Patel', 'Rahul Kumar', 'Sarah Johnson', 'Amit Sharma', 'Kavita Reddy'];
  const sources = ['Website', 'Referral', 'Direct', 'Social Media', 'Phone', 'Email'];
  const statuses = ['New Lead', 'Contacted', 'Qualified', 'Proposal Sent', 'Negotiation', 'Closed Won', 'Closed Lost'];

  const handleExportExcel = () => {
    alert('Exporting MIS report to Excel...');
  };

  const handleExportPDF = () => {
    alert('Generating PDF report...');
  };

  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
  };

  const COLORS = [
    theme.palette.primary.main,
    theme.palette.success.main,
    theme.palette.warning.main,
    theme.palette.error.main,
    theme.palette.info.main
  ];

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Grid container spacing={2} alignItems="center" sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6}>
          <Typography variant="h4" fontWeight="600">
            Lead MIS Reports
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Management Information System for Lead Analytics and Reporting
          </Typography>
        </Grid>
        <Grid item xs={12} sm={6} sx={{ textAlign: 'right' }}>
          <Button
            variant="outlined"
            startIcon={<DownloadIcon />}
            onClick={handleExportExcel}
            sx={{ mr: 1 }}
          >
            Export Excel
          </Button>
          <Button
            variant="contained"
            startIcon={<PdfIcon />}
            onClick={handleExportPDF}
          >
            Generate PDF
          </Button>
        </Grid>
      </Grid>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                select
                label="Date Range"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                InputProps={{
                  startAdornment: <DateRangeIcon sx={{ color: 'text.secondary', mr: 1 }} />
                }}
              >
                <MenuItem value="today">Today</MenuItem>
                <MenuItem value="yesterday">Yesterday</MenuItem>
                <MenuItem value="thisWeek">This Week</MenuItem>
                <MenuItem value="lastWeek">Last Week</MenuItem>
                <MenuItem value="thisMonth">This Month</MenuItem>
                <MenuItem value="lastMonth">Last Month</MenuItem>
                <MenuItem value="thisQuarter">This Quarter</MenuItem>
                <MenuItem value="thisYear">This Year</MenuItem>
                <MenuItem value="custom">Custom Range</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth>
                <InputLabel>Filter by Agent</InputLabel>
                <Select
                  multiple
                  value={selectedAgents}
                  onChange={(e) => setSelectedAgents(e.target.value)}
                  input={<OutlinedInput label="Filter by Agent" />}
                  renderValue={(selected) => selected.join(', ')}
                >
                  {agents.map((agent) => (
                    <MenuItem key={agent} value={agent}>
                      <Checkbox checked={selectedAgents.indexOf(agent) > -1} />
                      <ListItemText primary={agent} />
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth>
                <InputLabel>Filter by Source</InputLabel>
                <Select
                  multiple
                  value={selectedSources}
                  onChange={(e) => setSelectedSources(e.target.value)}
                  input={<OutlinedInput label="Filter by Source" />}
                  renderValue={(selected) => selected.join(', ')}
                >
                  {sources.map((source) => (
                    <MenuItem key={source} value={source}>
                      <Checkbox checked={selectedSources.indexOf(source) > -1} />
                      <ListItemText primary={source} />
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth>
                <InputLabel>Filter by Status</InputLabel>
                <Select
                  multiple
                  value={selectedStatuses}
                  onChange={(e) => setSelectedStatuses(e.target.value)}
                  input={<OutlinedInput label="Filter by Status" />}
                  renderValue={(selected) => selected.join(', ')}
                >
                  {statuses.map((status) => (
                    <MenuItem key={status} value={status}>
                      <Checkbox checked={selectedStatuses.indexOf(status) > -1} />
                      <ListItemText primary={status} />
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`, color: 'white' }}>
            <CardContent>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>Total Leads</Typography>
                  <Typography variant="h3" fontWeight="700">180</Typography>
                  <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mt: 1 }}>
                    <TrendingUpIcon fontSize="small" />
                    <Typography variant="caption">+12% from last month</Typography>
                  </Stack>
                </Box>
                <PeopleIcon sx={{ fontSize: 60, opacity: 0.3 }} />
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: `linear-gradient(135deg, ${theme.palette.success.main} 0%, ${theme.palette.success.dark} 100%)`, color: 'white' }}>
            <CardContent>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>Conversion Rate</Typography>
                  <Typography variant="h3" fontWeight="700">34.2%</Typography>
                  <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mt: 1 }}>
                    <TrendingUpIcon fontSize="small" />
                    <Typography variant="caption">+5.3% from last month</Typography>
                  </Stack>
                </Box>
                <AssessmentIcon sx={{ fontSize: 60, opacity: 0.3 }} />
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: `linear-gradient(135deg, ${theme.palette.warning.main} 0%, ${theme.palette.warning.dark} 100%)`, color: 'white' }}>
            <CardContent>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>Total Revenue</Typography>
                  <Typography variant="h3" fontWeight="700">₹3.9Cr</Typography>
                  <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mt: 1 }}>
                    <TrendingUpIcon fontSize="small" />
                    <Typography variant="caption">+18% from last month</Typography>
                  </Stack>
                </Box>
                <AttachMoneyIcon sx={{ fontSize: 60, opacity: 0.3 }} />
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: `linear-gradient(135deg, ${theme.palette.error.main} 0%, ${theme.palette.error.dark} 100%)`, color: 'white' }}>
            <CardContent>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>Lost Leads</Typography>
                  <Typography variant="h3" fontWeight="700">18</Typography>
                  <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mt: 1 }}>
                    <TrendingDownIcon fontSize="small" />
                    <Typography variant="caption">-8% from last month</Typography>
                  </Stack>
                </Box>
                <TrendingDownIcon sx={{ fontSize: 60, opacity: 0.3 }} />
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabs */}
      <Paper sx={{ mb: 2 }}>
        <Tabs value={currentTab} onChange={handleTabChange} variant="fullWidth">
          <Tab icon={<PieChartIcon />} label="Status Distribution" iconPosition="start" />
          <Tab icon={<BarChartIcon />} label="Performance Analysis" iconPosition="start" />
          <Tab icon={<ShowChartIcon />} label="Trends & Patterns" iconPosition="start" />
          <Tab icon={<AssessmentIcon />} label="Detailed Reports" iconPosition="start" />
        </Tabs>
      </Paper>

      {/* Tab Content */}
      {currentTab === 0 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight="600" gutterBottom>
                  Leads by Status
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={leadsByStatusData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label
                    >
                      {leadsByStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight="600" gutterBottom>
                  Leads by Source
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={leadsBySourceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <RechartsTooltip />
                    <Legend />
                    <Bar dataKey="value" fill={theme.palette.primary.main} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {currentTab === 1 && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight="600" gutterBottom>
                  Agent Performance Summary
                </Typography>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Agent Name</TableCell>
                        <TableCell align="center">Total Leads</TableCell>
                        <TableCell align="center">Converted</TableCell>
                        <TableCell align="center">Conversion Rate</TableCell>
                        <TableCell align="right">Revenue Generated</TableCell>
                        <TableCell align="center">Performance</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {agentPerformanceData.map((agent) => (
                        <TableRow key={agent.name} hover>
                          <TableCell>
                            <Typography variant="subtitle2" fontWeight="600">
                              {agent.name}
                            </Typography>
                          </TableCell>
                          <TableCell align="center">{agent.leads}</TableCell>
                          <TableCell align="center">{agent.converted}</TableCell>
                          <TableCell align="center">
                            <Chip
                              label={`${agent.conversionRate}%`}
                              size="small"
                              color={agent.conversionRate >= 35 ? 'success' : agent.conversionRate >= 30 ? 'warning' : 'error'}
                            />
                          </TableCell>
                          <TableCell align="right">
                            <Typography variant="body2" fontWeight="600" color="success.main">
                              ₹{(agent.revenue / 100000).toFixed(1)}L
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Chip
                              label={agent.conversionRate >= 35 ? 'Excellent' : agent.conversionRate >= 30 ? 'Good' : 'Needs Improvement'}
                              size="small"
                              color={agent.conversionRate >= 35 ? 'success' : agent.conversionRate >= 30 ? 'primary' : 'warning'}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight="600" gutterBottom>
                  Conversion by Policy Type
                </Typography>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Policy Type</TableCell>
                        <TableCell align="center">Total Leads</TableCell>
                        <TableCell align="center">Converted</TableCell>
                        <TableCell align="center">Conversion Rate</TableCell>
                        <TableCell>Progress</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {conversionByPolicyType.map((policy) => (
                        <TableRow key={policy.type} hover>
                          <TableCell>
                            <Typography variant="subtitle2" fontWeight="600">
                              {policy.type} Insurance
                            </Typography>
                          </TableCell>
                          <TableCell align="center">{policy.total}</TableCell>
                          <TableCell align="center">{policy.converted}</TableCell>
                          <TableCell align="center">
                            <Chip
                              label={`${policy.rate}%`}
                              size="small"
                              color={policy.rate >= 35 ? 'success' : policy.rate >= 30 ? 'warning' : 'error'}
                            />
                          </TableCell>
                          <TableCell>
                            <Box sx={{ width: '100%', display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Box
                                sx={{
                                  flex: 1,
                                  height: 8,
                                  bgcolor: alpha(theme.palette.grey[500], 0.1),
                                  borderRadius: 1,
                                  overflow: 'hidden'
                                }}
                              >
                                <Box
                                  sx={{
                                    width: `${policy.rate}%`,
                                    height: '100%',
                                    bgcolor: policy.rate >= 35 ? theme.palette.success.main : policy.rate >= 30 ? theme.palette.warning.main : theme.palette.error.main,
                                    borderRadius: 1
                                  }}
                                />
                              </Box>
                              <Typography variant="caption" fontWeight="600">
                                {policy.rate}%
                              </Typography>
                            </Box>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {currentTab === 2 && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight="600" gutterBottom>
                  Lead Generation & Conversion Trends
                </Typography>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={leadsTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <RechartsTooltip />
                    <Legend />
                    <Line type="monotone" dataKey="leads" stroke={theme.palette.primary.main} strokeWidth={2} name="Total Leads" />
                    <Line type="monotone" dataKey="converted" stroke={theme.palette.success.main} strokeWidth={2} name="Converted" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {currentTab === 3 && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight="600" gutterBottom>
                  Detailed MIS Report
                </Typography>
                <Divider sx={{ my: 2 }} />
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle2" color="text.secondary">Report Generated On:</Typography>
                    <Typography variant="body1" fontWeight="600">{new Date().toLocaleString()}</Typography>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle2" color="text.secondary">Period:</Typography>
                    <Typography variant="body1" fontWeight="600">This Month</Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                      <Button variant="outlined" startIcon={<DownloadIcon />} onClick={handleExportExcel}>
                        Download Excel
                      </Button>
                      <Button variant="outlined" startIcon={<PdfIcon />} onClick={handleExportPDF}>
                        Download PDF
                      </Button>
                    </Stack>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </Box>
  );
};

export default LeadMIS;
