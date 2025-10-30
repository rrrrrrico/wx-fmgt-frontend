import { mockVehicles } from '../mock-data'

export interface Vehicle {
  id: string
  name: string
  plateNumber: string
  model: string
  make: string
  year: number
  vin: string
  status: 'active' | 'inactive' | 'maintenance' | 'retired'
  mileage: number
  fuelType: string
  color: string
  groupId?: string
  ownerId?: string
  lastMaintenance?: string
  nextMaintenance?: string
  insuranceExpiry?: string
  registrationExpiry?: string
  createdAt: string
}

export const vehicleApi = {
  getAll: async (): Promise<Vehicle[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))
    return mockVehicles
  },

  getById: async (id: string): Promise<Vehicle | undefined> => {
    await new Promise(resolve => setTimeout(resolve, 300))
    return mockVehicles.find(v => v.id === id)
  },

  create: async (data: Partial<Vehicle>): Promise<Vehicle> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const newVehicle: Vehicle = {
      id: String(Date.now()),
      name: data.name || '',
      plateNumber: data.plateNumber || '',
      model: data.model || '',
      make: data.make || '',
      year: data.year || new Date().getFullYear(),
      vin: data.vin || '',
      status: data.status || 'active',
      mileage: data.mileage || 0,
      fuelType: data.fuelType || 'Gasoline',
      color: data.color || '',
      groupId: data.groupId,
      ownerId: data.ownerId,
      createdAt: new Date().toISOString(),
    }
    mockVehicles.push(newVehicle)
    return newVehicle
  },

  update: async (id: string, data: Partial<Vehicle>): Promise<Vehicle> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const index = mockVehicles.findIndex(v => v.id === id)
    if (index !== -1) {
      mockVehicles[index] = { ...mockVehicles[index], ...data }
      return mockVehicles[index]
    }
    throw new Error('Vehicle not found')
  },

  delete: async (id: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const index = mockVehicles.findIndex(v => v.id === id)
    if (index !== -1) {
      mockVehicles.splice(index, 1)
    }
  },
}

