import { mockMaintenance } from '../mock-data'

export interface Maintenance {
  id: string
  vehicleId: string
  type: string
  description: string
  date: string
  cost: number
  mileage: number
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled'
  nextDueDate?: string
  nextDueMileage?: number
  provider?: string
  notes?: string
  createdAt: string
}

export const maintenanceApi = {
  getAll: async (): Promise<Maintenance[]> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    return mockMaintenance
  },

  getById: async (id: string): Promise<Maintenance | undefined> => {
    await new Promise(resolve => setTimeout(resolve, 300))
    return mockMaintenance.find(m => m.id === id)
  },

  getByVehicle: async (vehicleId: string): Promise<Maintenance[]> => {
    await new Promise(resolve => setTimeout(resolve, 400))
    return mockMaintenance.filter(m => m.vehicleId === vehicleId)
  },

  create: async (data: Partial<Maintenance>): Promise<Maintenance> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const newMaintenance: Maintenance = {
      id: String(Date.now()),
      vehicleId: data.vehicleId || '',
      type: data.type || '',
      description: data.description || '',
      date: data.date || new Date().toISOString().split('T')[0],
      cost: data.cost || 0,
      mileage: data.mileage || 0,
      status: data.status || 'scheduled',
      nextDueDate: data.nextDueDate,
      nextDueMileage: data.nextDueMileage,
      provider: data.provider,
      notes: data.notes,
      createdAt: new Date().toISOString(),
    }
    mockMaintenance.push(newMaintenance)
    return newMaintenance
  },

  update: async (id: string, data: Partial<Maintenance>): Promise<Maintenance> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const index = mockMaintenance.findIndex(m => m.id === id)
    if (index !== -1) {
      mockMaintenance[index] = { ...mockMaintenance[index], ...data }
      return mockMaintenance[index]
    }
    throw new Error('Maintenance record not found')
  },

  delete: async (id: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const index = mockMaintenance.findIndex(m => m.id === id)
    if (index !== -1) {
      mockMaintenance.splice(index, 1)
    }
  },
}

