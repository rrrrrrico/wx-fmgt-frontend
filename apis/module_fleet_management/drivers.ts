import { mockDrivers } from '../mock-data'

export interface Driver {
  id: string
  name: string
  email: string
  phone: string
  licenseNumber: string
  licenseExpiry: string
  licenseClass: string
  status: 'active' | 'inactive' | 'suspended'
  address?: string
  dateOfBirth?: string
  hireDate?: string
  avatar?: string
  rating?: number
  totalShifts?: number
  totalDistance?: number
}

export const driverApi = {
  getAll: async (): Promise<Driver[]> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    return mockDrivers
  },

  getById: async (id: string): Promise<Driver | undefined> => {
    await new Promise(resolve => setTimeout(resolve, 300))
    return mockDrivers.find(d => d.id === id)
  },

  create: async (data: Partial<Driver>): Promise<Driver> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const newDriver: Driver = {
      id: String(Date.now()),
      name: data.name || '',
      email: data.email || '',
      phone: data.phone || '',
      licenseNumber: data.licenseNumber || '',
      licenseExpiry: data.licenseExpiry || '',
      licenseClass: data.licenseClass || 'Class C',
      status: data.status || 'active',
      address: data.address,
      dateOfBirth: data.dateOfBirth,
      hireDate: data.hireDate,
      avatar: data.avatar,
      rating: 0,
      totalShifts: 0,
      totalDistance: 0,
    }
    mockDrivers.push(newDriver)
    return newDriver
  },

  update: async (id: string, data: Partial<Driver>): Promise<Driver> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const index = mockDrivers.findIndex(d => d.id === id)
    if (index !== -1) {
      mockDrivers[index] = { ...mockDrivers[index], ...data }
      return mockDrivers[index]
    }
    throw new Error('Driver not found')
  },

  delete: async (id: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const index = mockDrivers.findIndex(d => d.id === id)
    if (index !== -1) {
      mockDrivers.splice(index, 1)
    }
  },
}

