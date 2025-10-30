'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { LOCAL_STORAGE_KEYS } from '@/configs/constants'

interface Workspace {
  id: string
  name: string
  slug: string
  logo?: string
  settings?: {
    currency: string
    timezone: string
    dateFormat: string
  }
}

interface WorkspaceContextType {
  workspace: Workspace | null
  setWorkspace: (workspace: Workspace) => void
  clearWorkspace: () => void
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined)

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [workspace, setWorkspaceState] = useState<Workspace | null>(null)

  useEffect(() => {
    // Load workspace from localStorage
    const savedWorkspace = localStorage.getItem(LOCAL_STORAGE_KEYS.WORKSPACE)
    if (savedWorkspace) {
      setWorkspaceState(JSON.parse(savedWorkspace))
    } else {
      // Set default mock workspace
      const mockWorkspace: Workspace = {
        id: 'workspace-1',
        name: 'Demo Fleet Company',
        slug: 'demo-fleet',
        logo: '',
        settings: {
          currency: 'USD',
          timezone: 'UTC',
          dateFormat: 'yyyy-MM-dd',
        },
      }
      setWorkspaceState(mockWorkspace)
      localStorage.setItem(LOCAL_STORAGE_KEYS.WORKSPACE, JSON.stringify(mockWorkspace))
    }
  }, [])

  const setWorkspace = (workspace: Workspace) => {
    setWorkspaceState(workspace)
    localStorage.setItem(LOCAL_STORAGE_KEYS.WORKSPACE, JSON.stringify(workspace))
  }

  const clearWorkspace = () => {
    setWorkspaceState(null)
    localStorage.removeItem(LOCAL_STORAGE_KEYS.WORKSPACE)
  }

  return (
    <WorkspaceContext.Provider value={{ workspace, setWorkspace, clearWorkspace }}>
      {children}
    </WorkspaceContext.Provider>
  )
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext)
  if (context === undefined) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider')
  }
  return context
}

