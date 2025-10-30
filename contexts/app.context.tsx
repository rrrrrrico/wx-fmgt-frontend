'use client'

import React from 'react'
import { AuthProvider } from './auth.context'
import { UserProvider } from './user.context'
import { WorkspaceProvider } from './workspace.context'
import { ThemeProvider } from './theme.context'
import { LocaleProvider } from './locale.context'

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <AuthProvider>
          <UserProvider>
            <WorkspaceProvider>
              {children}
            </WorkspaceProvider>
          </UserProvider>
        </AuthProvider>
      </LocaleProvider>
    </ThemeProvider>
  )
}

