import { useEffect, useState } from 'react'
import { AppLayout } from '@/containers/layout/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { DataTable } from '@/components/table/DataTable'
import { vehicleApi, Vehicle } from '@/apis/module_fleet_management/vehicles'
import { Plus, Search, Edit, Trash, Eye } from 'lucide-react'
import { Alert } from '@/lib/alert'
import { formatDate } from '@/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { mockVehicleGroups, mockOwners } from '@/apis/mock-data'

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [filteredVehicles, setFilteredVehicles] = useState<Vehicle[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null)
  const [batchMode, setBatchMode] = useState(false)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [groupId, setGroupId] = useState<string>('all')
  const [formData, setFormData] = useState({
    name: '',
    plateNumber: '',
    make: '',
    model: '',
    year: new Date().getFullYear(),
    vin: '',
    status: 'active' as any,
    mileage: 0,
    fuelType: 'Gasoline',
    color: '',
    groupId: '',
  })

  useEffect(() => {
    loadVehicles()
  }, [])

  useEffect(() => {
    let list = vehicles
    if (groupId !== 'all') list = list.filter(v => (v as any).groupId === groupId)
    const filtered = list.filter(vehicle =>
      vehicle.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.plateNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.make.toLowerCase().includes(searchQuery.toLowerCase())
    )
    setFilteredVehicles(filtered)
  }, [searchQuery, vehicles, groupId])

  const loadVehicles = async () => {
    try {
      setIsLoading(true)
      const data = await vehicleApi.getAll()
      setVehicles(data)
      setFilteredVehicles(data)
    } catch (error) {
      Alert.error('Error', 'Failed to load vehicles')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAdd = () => {
    setEditingVehicle(null)
    setFormData({
      name: '',
      plateNumber: '',
      make: '',
      model: '',
      year: new Date().getFullYear(),
      vin: '',
      status: 'active',
      mileage: 0,
      fuelType: 'Gasoline',
      color: '',
      groupId: '',
    })
    setIsDialogOpen(true)
  }

  const handleEdit = (vehicle: Vehicle) => {
    setEditingVehicle(vehicle)
    setFormData({
      name: vehicle.name,
      plateNumber: vehicle.plateNumber,
      make: vehicle.make,
      model: vehicle.model,
      year: vehicle.year,
      vin: vehicle.vin,
      status: vehicle.status,
      mileage: vehicle.mileage,
      fuelType: vehicle.fuelType,
      color: vehicle.color,
      groupId: (vehicle as any).groupId || '',
    })
    setIsDialogOpen(true)
  }

  const handleSave = async () => {
    try {
      if (editingVehicle) {
        await vehicleApi.update(editingVehicle.id, formData)
        Alert.success('Success', 'Vehicle updated successfully')
      } else {
        await vehicleApi.create(formData)
        Alert.success('Success', 'Vehicle added successfully')
      }
      setIsDialogOpen(false)
      loadVehicles()
    } catch (error) {
      Alert.error('Error', 'Failed to save vehicle')
    }
  }

  const handleDelete = async (vehicle: Vehicle) => {
    if (confirm(`Are you sure you want to delete ${vehicle.name}?`)) {
      try {
        await vehicleApi.delete(vehicle.id)
        Alert.success('Success', 'Vehicle deleted successfully')
        loadVehicles()
      } catch (error) {
        Alert.error('Error', 'Failed to delete vehicle')
      }
    }
  }

  const columns = [
    batchMode && {
      header: (
        <input
          type="checkbox"
          aria-label="Select All"
          checked={selectedIds.size === filteredVehicles.length && filteredVehicles.length > 0}
          onChange={(e) => {
            if (e.target.checked) setSelectedIds(new Set(filteredVehicles.map(v => v.id as any)))
            else setSelectedIds(new Set())
          }}
        />
      ),
      cell: (row: Vehicle) => (
        <input
          type="checkbox"
          checked={selectedIds.has(row.id as any)}
          onChange={(e) => {
            setSelectedIds(prev => {
              const next = new Set(prev)
              if (e.target.checked) next.add(row.id as any)
              else next.delete(row.id as any)
              return next
            })
          }}
        />
      ),
    },
    {
      header: 'Vehicle Info',
      accessor: (row: Vehicle) => (
        <div>
          <div className="font-medium">{row.name}</div>
          <div className="text-xs text-muted-foreground">{row.make} {row.model} ({row.year})</div>
          <div className="text-xs text-muted-foreground">Color: {row.color || '-'}</div>
        </div>
      ),
    },
    {
      header: 'Vehicle Group',
      accessor: (row: Vehicle) => {
        const gid = (row as any).groupId
        const g = mockVehicleGroups.find(x => x.id === gid)
        return g ? g.name : 'Not Assigned'
      },
    },
    {
      header: 'Seats',
      accessor: () => 5,
    },
    {
      header: 'Region',
      accessor: () => 'HK',
    },
    {
      header: 'Owner',
      accessor: (row: Vehicle) => {
        const owner = (mockOwners as any)[0]
        return (
          <div>
            <div>Alex Owner{Number(row.id) || ''}</div>
            <div className="text-xs text-muted-foreground">owner{Number(row.id) || ''}@example.com</div>
          </div>
        )
      },
    },
    {
      header: 'Status',
      cell: (row: Vehicle) => {
        const statusColors: Record<string, any> = {
          active: 'success',
          inactive: 'secondary',
          maintenance: 'warning',
          retired: 'destructive',
        }
        return <Badge variant={statusColors[row.status]}>{row.status}</Badge>
      },
    },
    {
      header: 'Actions',
      cell: (row: Vehicle) => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => handleEdit(row)}>
            <Edit className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => handleDelete(row)}>
            <Trash className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ]

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Vehicles</h1>
            <p className="text-muted-foreground">Manage your fleet vehicles</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant={batchMode ? 'secondary' : 'default'} onClick={() => { setBatchMode(!batchMode); setSelectedIds(new Set()) }}>
              {batchMode ? 'Exit Batch' : 'Batch Management'}
            </Button>
            <Button onClick={handleAdd}>
              <Plus className="mr-2 h-4 w-4" />
              Add Vehicle
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <Select value={groupId} onValueChange={(v) => setGroupId(v)}>
                <SelectTrigger className="w-48"><SelectValue placeholder="Select an Option" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Groups</SelectItem>
                  {mockVehicleGroups.map(g => (
                    <SelectItem key={g.id} value={g.id}>{g.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" onClick={() => setGroupId('all')}>Clear</Button>
              {batchMode && (
                <>
                  <Button variant="destructive">Cancel</Button>
                  <Button>Update Vehicle Group</Button>
                  <Button>Copy Shifts to Next Week</Button>
                </>
              )}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search vehicles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <DataTable data={filteredVehicles} columns={columns} />
          </CardContent>
        </Card>
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}</DialogTitle>
            <DialogDescription>
              {editingVehicle ? 'Update vehicle information' : 'Enter vehicle details'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Vehicle Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Toyota Camry 2023"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="plateNumber">Plate Number *</Label>
                <Input
                  id="plateNumber"
                  value={formData.plateNumber}
                  onChange={(e) => setFormData({ ...formData, plateNumber: e.target.value })}
                  placeholder="ABC-1234"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="vehicleGroup">Vehicle Group</Label>
                <Select value={formData.groupId} onValueChange={(value) => setFormData({ ...formData, groupId: value })}>
                  <SelectTrigger id="vehicleGroup">
                    <SelectValue placeholder="Select group" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Not Assigned</SelectItem>
                    {mockVehicleGroups.map(g => (
                      <SelectItem key={g.id} value={g.id}>{g.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="make">Make *</Label>
                <Input
                  id="make"
                  value={formData.make}
                  onChange={(e) => setFormData({ ...formData, make: e.target.value })}
                  placeholder="Toyota"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="model">Model *</Label>
                <Input
                  id="model"
                  value={formData.model}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                  placeholder="Camry"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="year">Year *</Label>
                <Input
                  id="year"
                  type="number"
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="vin">VIN</Label>
                <Input
                  id="vin"
                  value={formData.vin}
                  onChange={(e) => setFormData({ ...formData, vin: e.target.value })}
                  placeholder="1HGCM82633A123456"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => setFormData({ ...formData, status: value as any })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="retired">Retired</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="mileage">Mileage (km)</Label>
                <Input
                  id="mileage"
                  type="number"
                  value={formData.mileage}
                  onChange={(e) => setFormData({ ...formData, mileage: parseInt(e.target.value) })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="color">Color</Label>
                <Input
                  id="color"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  placeholder="Silver"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="fuelType">Fuel Type</Label>
              <Select
                value={formData.fuelType}
                onValueChange={(value) => setFormData({ ...formData, fuelType: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Gasoline">Gasoline</SelectItem>
                  <SelectItem value="Diesel">Diesel</SelectItem>
                  <SelectItem value="Electric">Electric</SelectItem>
                  <SelectItem value="Hybrid">Hybrid</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  )
}

