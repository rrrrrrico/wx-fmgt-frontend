import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  AppBar,
  Toolbar,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Chip,
  LinearProgress,
} from '@mui/material'
import {
  Dashboard as DashboardIcon,
  DirectionsCar,
  People,
  CalendarToday,
  Build,
  TrendingUp,
  Menu as MenuIcon,
  Notifications,
  Settings,
  Logout,
  DarkMode,
  LightMode,
} from '@mui/icons-material'
import { useState } from 'react'
import useTranslation from 'next-translate/useTranslation'

const menuItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/app/dashboard' },
  { text: 'Vehicles', icon: <DirectionsCar />, path: '/app/vehicles' },
  { text: 'Drivers', icon: <People />, path: '/app/drivers' },
  { text: 'Shifts', icon: <CalendarToday />, path: '/app/shifts' },
  { text: 'Maintenance', icon: <Build />, path: '/app/maintenance' },
]

export default function DashboardMUI() {
  const { t } = useTranslation('fleet')
  const [open, setOpen] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

  const statsCards = [
    { title: 'Total Vehicles', value: '10', icon: <DirectionsCar />, color: '#1976d2', percentage: 85 },
    { title: 'Active Drivers', value: '8', icon: <People />, color: '#2e7d32', percentage: 75 },
    { title: 'Today Shifts', value: '5', icon: <CalendarToday />, color: '#9c27b0', percentage: 60 },
    { title: 'Monthly Revenue', value: '$24,500', icon: <TrendingUp />, color: '#ed6c02', percentage: 90 },
  ]

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* App Bar */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          bgcolor: 'primary.main',
        }}
      >
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={() => setOpen(!open)}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            WX Fleet Management
          </Typography>
          
          <IconButton color="inherit" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <LightMode /> : <DarkMode />}
          </IconButton>
          
          <IconButton color="inherit">
            <Notifications />
          </IconButton>
          
          <IconButton
            onClick={(e) => setAnchorEl(e.currentTarget)}
            sx={{ ml: 1 }}
          >
            <Avatar sx={{ bgcolor: 'secondary.main' }}>A</Avatar>
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Drawer
        variant="persistent"
        open={open}
        sx={{
          width: 240,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: 240,
            boxSizing: 'border-box',
          },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto', mt: 2 }}>
          <List>
            {menuItems.map((item) => (
              <ListItem button key={item.text}>
                <ListItemIcon sx={{ color: 'primary.main' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItem>
            ))}
          </List>
          <Divider />
          <List>
            <ListItem button>
              <ListItemIcon>
                <Settings />
              </ListItemIcon>
              <ListItemText primary="Settings" />
            </ListItem>
          </List>
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: 'background.default',
          p: 3,
          mt: 8,
          minHeight: 'calc(100vh - 64px)',
        }}
      >
        <Container maxWidth="xl">
          {/* Header */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
              {t('dashboard')}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Welcome back! Here's what's happening with your fleet today.
            </Typography>
          </Box>

          {/* Stats Cards */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {statsCards.map((card, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: 4,
                    },
                  }}
                >
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                      <Box
                        sx={{
                          bgcolor: `${card.color}15`,
                          borderRadius: 2,
                          p: 1.5,
                        }}
                      >
                        {card.icon}
                      </Box>
                      <Chip
                        label={card.percentage + '%'}
                        size="small"
                        sx={{ bgcolor: `${card.color}15`, color: card.color }}
                      />
                    </Box>
                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                      {card.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {card.title}
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={card.percentage}
                      sx={{
                        mt: 2,
                        height: 6,
                        borderRadius: 3,
                        bgcolor: 'grey.200',
                        '& .MuiLinearProgress-bar': {
                          bgcolor: card.color,
                        },
                      }}
                    />
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Recent Activity */}
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                    Recent Shifts
                  </Typography>
                  <Divider sx={{ my: 2 }} />
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {[
                      { driver: 'John Smith', vehicle: 'Toyota Camry', time: '08:00 - 16:00', status: 'Completed' },
                      { driver: 'Sarah Johnson', vehicle: 'Honda CR-V', time: '09:00 - 17:00', status: 'In Progress' },
                      { driver: 'Michael Chen', vehicle: 'Ford Transit', time: '07:00 - 15:00', status: 'Scheduled' },
                    ].map((shift, idx) => (
                      <Box
                        key={idx}
                        sx={{
                          p: 2,
                          borderRadius: 2,
                          bgcolor: 'grey.50',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <Box>
                          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                            {shift.driver} - {shift.vehicle}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {shift.time}
                          </Typography>
                        </Box>
                        <Chip
                          label={shift.status}
                          size="small"
                          color={
                            shift.status === 'Completed'
                              ? 'success'
                              : shift.status === 'In Progress'
                              ? 'warning'
                              : 'default'
                          }
                        />
                      </Box>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                    Fleet Utilization
                  </Typography>
                  <Box sx={{ mt: 3 }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, color: 'primary.main' }}>
                      78%
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      Average Utilization
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={78}
                      sx={{ height: 10, borderRadius: 5 }}
                    />
                  </Box>
                  <Divider sx={{ my: 3 }} />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">Active</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>8 vehicles</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2">Maintenance</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>2 vehicles</Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* User Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
      >
        <MenuItem>
          <ListItemIcon>
            <Settings fontSize="small" />
          </ListItemIcon>
          Settings
        </MenuItem>
        <MenuItem>
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>
    </Box>
  )
}


