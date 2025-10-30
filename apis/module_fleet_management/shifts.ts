import { mockShifts } from '../mock-data'

export interface Shift {
  id: string
  driverId: string
  vehicleId: string
  date: string
  startTime: string
  endTime: string
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled'
  distance?: number
  revenue?: number
  expenses?: number
  notes?: string
  createdAt: string
}

export const shiftApi = {
  getAll: async (): Promise<Shift[]> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    return mockShifts
  },

  getById: async (id: string): Promise<Shift | undefined> => {
    await new Promise(resolve => setTimeout(resolve, 300))
    return mockShifts.find(s => s.id === id)
  },

  getByDriver: async (driverId: string): Promise<Shift[]> => {
    await new Promise(resolve => setTimeout(resolve, 400))
    return mockShifts.filter(s => s.driverId === driverId)
  },

  create: async (data: Partial<Shift>): Promise<Shift> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const newShift: Shift = {
      id: String(Date.now()),
      driverId: data.driverId || '',
      vehicleId: data.vehicleId || '',
      date: data.date || new Date().toISOString().split('T')[0],
      startTime: data.startTime || '',
      endTime: data.endTime || '',
      status: data.status || 'scheduled',
      distance: data.distance || 0,
      revenue: data.revenue || 0,
      expenses: data.expenses || 0,
      notes: data.notes,
      createdAt: new Date().toISOString(),
    }
    mockShifts.push(newShift)
    return newShift
  },

  update: async (id: string, data: Partial<Shift>): Promise<Shift> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const index = mockShifts.findIndex(s => s.id === id)
    if (index !== -1) {
      mockShifts[index] = { ...mockShifts[index], ...data }
      return mockShifts[index]
    }
    throw new Error('Shift not found')
  },

  delete: async (id: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const index = mockShifts.findIndex(s => s.id === id)
    if (index !== -1) {
      mockShifts.splice(index, 1)
    }
  },
}

