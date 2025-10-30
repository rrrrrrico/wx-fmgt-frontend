'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './auth.context'

interface UserPermissions {
  canManageVehicles: boolean
  canManageDrivers: boolean
  canManageShifts: boolean
  canManageMaintenance: boolean
  canViewAnalytics: boolean
  canManageUsers: boolean
}

interface UserContextType {
  permissions: UserPermissions
  hasPermission: (permission: keyof UserPermissions) => boolean
  isAdmin: boolean
  isDriver: boolean
  isSystemAdmin: boolean
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const [permissions, setPermissions] = useState<UserPermissions>({
    canManageVehicles: false,
    canManageDrivers: false,
    canManageShifts: false,
    canManageMaintenance: false,
    canViewAnalytics: false,
    canManageUsers: false,
  })

  useEffect(() => {
    if (user) {
      // Set permissions based on user role
      const role = user.role

      if (role === 'system_admin') {
        setPermissions({
          canManageVehicles: true,
          canManageDrivers: true,
          canManageShifts: true,
          canManageMaintenance: true,
          canViewAnalytics: true,
          canManageUsers: true,
        })
      } else if (role === 'admin') {
        setPermissions({
          canManageVehicles: true,
          canManageDrivers: true,
          canManageShifts: true,
          canManageMaintenance: true,
          canViewAnalytics: true,
          canManageUsers: true,
        })
      } else if (role === 'user') {
        setPermissions({
          canManageVehicles: true,
          canManageDrivers: true,
          canManageShifts: true,
          canManageMaintenance: true,
          canViewAnalytics: true,
          canManageUsers: false,
        })
      } else if (role === 'driver') {
        setPermissions({
          canManageVehicles: false,
          canManageDrivers: false,
          canManageShifts: true,
          canManageMaintenance: false,
          canViewAnalytics: false,
          canManageUsers: false,
        })
      }
    }
  }, [user])

  const hasPermission = (permission: keyof UserPermissions) => {
    return permissions[permission]
  }

  const isAdmin = user?.role === 'admin'
  const isDriver = user?.role === 'driver'
  const isSystemAdmin = user?.role === 'system_admin'

  return (
    <UserContext.Provider
      value={{
        permissions,
        hasPermission,
        isAdmin,
        isDriver,
        isSystemAdmin,
      }}
    >
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

