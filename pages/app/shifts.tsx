import { useEffect, useState } from 'react'
import { AppLayout } from '@/containers/layout/AppLayout'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { DataTable } from '@/components/table/DataTable'
import { shiftApi, Shift } from '@/apis/module_fleet_management/shifts'
import { mockVehicles, mockDrivers, mockPriceModels } from '@/apis/mock-data'
import { Plus, Search, Edit, Trash } from 'lucide-react'
import { Alert } from '@/lib/alert'
import { formatDate, formatCurrency } from '@/lib/utils'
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

export default function ShiftsPage() {
  const [shifts, setShifts] = useState<Shift[]>([])
  const [filteredShifts, setFilteredShifts] = useState<Shift[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingShift, setEditingShift] = useState<Shift | null>(null)
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    shiftType: 'Full Day Shift' as 'Full Day Shift' | 'Morning Shift' | 'Night Shift',
    driverId: 'none',
    vehicleId: '',
    priceModelId: mockPriceModels[0]?.id || 'none',
    price: 0,
    remarks: '',
  })
  const [files, setFiles] = useState<File[]>([])

  useEffect(() => {
    loadShifts()
  }, [])

  useEffect(() => {
    const filtered = shifts.filter(shift => {
      const driver = mockDrivers.find(d => d.id === shift.driverId)
      const vehicle = mockVehicles.find(v => v.id === shift.vehicleId)
      return (
        driver?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vehicle?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        shift.date.includes(searchQuery)
      )
    })
    setFilteredShifts(filtered)
  }, [searchQuery, shifts])

  const loadShifts = async () => {
    try {
      setIsLoading(true)
      const data = await shiftApi.getAll()
      setShifts(data)
      setFilteredShifts(data)
    } catch (error) {
      Alert.error('Error', 'Failed to load shifts')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAdd = () => {
    setEditingShift(null)
    setFormData({
      date: new Date().toISOString().split('T')[0],
      shiftType: 'Full Day Shift',
      driverId: 'none',
      vehicleId: '',
      priceModelId: mockPriceModels[0]?.id || 'none',
      price: mockPriceModels[0]?.price || 0,
      remarks: '',
    })
    setIsDialogOpen(true)
  }

  const handleEdit = (shift: Shift) => {
    setEditingShift(shift)
    setFormData({
      date: shift.date,
      shiftType: 'Full Day Shift',
      driverId: shift.driverId || 'none',
      vehicleId: shift.vehicleId || '',
      priceModelId: mockPriceModels[0]?.id || 'none',
      price: mockPriceModels[0]?.price || 0,
      remarks: shift.notes || '',
    })
    setIsDialogOpen(true)
  }

  const handleSave = async () => {
    Alert.success(editingShift ? 'Updated' : 'Created', 'Shift saved (mock).')
    setIsDialogOpen(false)
  }

  const handleDelete = async (shift: Shift) => {
    if (confirm('Are you sure you want to delete this shift?')) {
      try {
        await shiftApi.delete(shift.id)
        Alert.success('Success', 'Shift deleted successfully')
        loadShifts()
      } catch (error) {
        Alert.error('Error', 'Failed to delete shift')
      }
    }
  }

  const columns = [
    {
      header: 'Driver',
      accessor: (row: Shift) => {
        const driver = mockDrivers.find(d => d.id === row.driverId)
        return driver?.name || 'Unknown'
      },
    },
    {
      header: 'Vehicle',
      accessor: (row: Shift) => {
        const vehicle = mockVehicles.find(v => v.id === row.vehicleId)
        return vehicle?.name || 'Unknown'
      },
    },
    {
      header: 'Date',
      accessor: (row: Shift) => formatDate(row.date),
    },
    {
      header: 'Time',
      accessor: (row: Shift) => `${row.startTime} - ${row.endTime}`,
    },
    {
      header: 'Status',
      cell: (row: Shift) => {
        const statusColors: Record<string, any> = {
          scheduled: 'secondary',
          in_progress: 'warning',
          completed: 'success',
          cancelled: 'destructive',
        }
        return <Badge variant={statusColors[row.status]}>{row.status.replace('_', ' ')}</Badge>
      },
    },
    {
      header: 'Distance',
      accessor: (row: Shift) => row.distance ? `${row.distance} km` : '-',
    },
    {
      header: 'Revenue',
      accessor: (row: Shift) => row.revenue ? formatCurrency(row.revenue) : '-',
    },
    {
      header: 'Actions',
      cell: (row: Shift) => (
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
            <h1 className="text-3xl font-bold">Shifts</h1>
            <p className="text-muted-foreground">Manage driver shifts and schedules</p>
          </div>
          <Button onClick={handleAdd}>
            <Plus className="mr-2 h-4 w-4" />
            Schedule Shift
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search shifts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <DataTable data={filteredShifts} columns={columns} />
          </CardContent>
        </Card>
      </div>

      {/* Add/Edit Dialog - Create Shift style */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>{editingShift ? 'Update Shift' : 'Create Shift'}</DialogTitle>
            <DialogDescription>Fill in details to schedule a shift.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="driver">Driver</Label>
                <Select value={formData.driverId} onValueChange={(v) => setFormData({ ...formData, driverId: v })}>
                  <SelectTrigger id="driver">
                    <SelectValue placeholder="Select driver" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No Driver</SelectItem>
                    {mockDrivers.map(d => (
                      <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="vehicle">Vehicle</Label>
                <Select value={formData.vehicleId} onValueChange={(v) => setFormData({ ...formData, vehicleId: v })}>
                  <SelectTrigger id="vehicle">
                    <SelectValue placeholder="Select vehicle" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockVehicles.map(v => (
                      <SelectItem key={v.id} value={v.id}>{v.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="shiftType">Shift Type</Label>
              <Select value={formData.shiftType} onValueChange={(v) => setFormData({ ...formData, shiftType: v as any })}>
                <SelectTrigger id="shiftType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Full Day Shift">Full Day Shift</SelectItem>
                  <SelectItem value="Morning Shift">Morning Shift</SelectItem>
                  <SelectItem value="Night Shift">Night Shift</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="priceModel">Price Model</Label>
              <Select value={formData.priceModelId} onValueChange={(v) => setFormData({ ...formData, priceModelId: v })}>
                <SelectTrigger id="priceModel">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {mockPriceModels.map(m => (
                    <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Price</Label>
              <Input id="price" type="number" value={formData.price} onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value || '0') })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="remarks">Remarks</Label>
              <Input id="remarks" placeholder="Enter remarks..." value={formData.remarks} onChange={(e) => setFormData({ ...formData, remarks: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Picture / PDF</Label>
              <label htmlFor="shift-upload-2" className="block cursor-pointer rounded-md border p-6 text-center text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground">Click to upload (PNG, JPG, JPEG, PDF)</label>
              <input id="shift-upload-2" type="file" multiple accept="image/png,image/jpeg,application/pdf" className="hidden" onChange={(e) => setFiles(Array.from(e.target.files || []))} />
              {files.length > 0 && (
                <ul className="list-disc pl-5 text-sm">{files.map((f,i)=>(<li key={i}>{f.name}</li>))}</ul>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>{editingShift ? 'Update' : 'Create'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  )
}

