// Local Storage Keys
export const LOCAL_STORAGE_KEYS = {
  TOKEN: 'webxense_fleet_token',
  USER: 'webxense_fleet_user',
  WORKSPACE: 'webxense_fleet_workspace',
  THEME: 'webxense_fleet_theme',
  LOCALE: 'webxense_fleet_locale',
}

// API Endpoints
export const API_ENDPOINTS = {
  // Authentication
  LOGIN: '/public/v3/admin/login',
  DRIVER_LOGIN: '/public/v3/driver/login',
  REGISTER: '/public/v3/admin/register',
  FORGOT_PASSWORD: '/public/v3/admin/forgot-password',
  RESET_PASSWORD: '/public/v3/admin/reset-password',
  
  // User Management
  USERS: '/api/v2/user',
  ADMIN_USERS: '/api/v2/admin/user',
  CURRENT_USER: '/api/v2/user/me',
  
  // Fleet Management
  VEHICLES: '/api/v2/fleet/vehicle',
  VEHICLE_GROUPS: '/api/v2/fleet/vehicle-group',
  DRIVERS: '/api/v2/fleet/driver',
  OWNERS: '/api/v2/fleet/owner',
  SHIFTS: '/api/v2/fleet/shift',
  SHIFT_ANALYTICS: '/api/v2/fleet/shift/analytics',
  MAINTENANCE: '/api/v2/fleet/maintenance',
  ACCIDENTS: '/api/v2/fleet/accident',
  AGREEMENTS: '/api/v2/fleet/agreement',
  PRICE_MODELS: '/api/v2/fleet/price-model',
  
  // Workspace
  WORKSPACES: '/api/v2/workspace',
}

// User Roles
export const USER_ROLES = {
  SYSTEM_ADMIN: 'system_admin',
  ADMIN: 'admin',
  USER: 'user',
  DRIVER: 'driver',
}

// Vehicle Status
export const VEHICLE_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  MAINTENANCE: 'maintenance',
  RETIRED: 'retired',
}

// Shift Status
export const SHIFT_STATUS = {
  SCHEDULED: 'scheduled',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
}

// Maintenance Status
export const MAINTENANCE_STATUS = {
  SCHEDULED: 'scheduled',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
}

