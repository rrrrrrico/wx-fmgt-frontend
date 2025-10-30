import { useEffect, useState } from 'react'
import { AppLayout } from '@/containers/layout/AppLayout'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { DataTable } from '@/components/table/DataTable'
import { mockAgreements, mockVehicles, mockDrivers, mockPriceModels } from '@/apis/mock-data'
import { Plus, Search, Edit, Trash, FileText } from 'lucide-react'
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

interface Agreement {
  id: string
  vehicleId: string
  driverId: string
  priceModelId: string
  startDate: string
  endDate: string
  monthlyRate: number
  totalAmount: number
  status: string
  notes: string
  createdAt: string
}

export default function AgreementsPage() {
  const [agreements, setAgreements] = useState<Agreement[]>([])
  const [filteredAgreements, setFilteredAgreements] = useState<Agreement[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingAgreement, setEditingAgreement] = useState<Agreement | null>(null)
  const [formData, setFormData] = useState({
    vehicleId: '',
    driverId: '',
    priceModelId: '',
    startDate: '',
    endDate: '',
    monthlyRate: 0,
    notes: '',
    status: 'active',
  })

  useEffect(() => {
    loadAgreements()
  }, [])

  useEffect(() => {
    const filtered = agreements.filter(agreement => {
      const vehicle = mockVehicles.find(v => v.id === agreement.vehicleId)
      const driver = mockDrivers.find(d => d.id === agreement.driverId)
      return (
        vehicle?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        driver?.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    })
    setFilteredAgreements(filtered)
  }, [searchQuery, agreements])

  const loadAgreements = async () => {
    await new Promise(resolve => setTimeout(resolve, 500))
    setAgreements(mockAgreements)
    setFilteredAgreements(mockAgreements)
  }

  const handleAdd = () => {
    setEditingAgreement(null)
    setFormData({
      vehicleId: '',
      driverId: '',
      priceModelId: '',
      startDate: '',
      endDate: '',
      monthlyRate: 0,
      notes: '',
      status: 'active',
    })
    setIsDialogOpen(true)
  }

  const handleEdit = (agreement: Agreement) => {
    setEditingAgreement(agreement)
    setFormData({
      vehicleId: agreement.vehicleId,
      driverId: agreement.driverId,
      priceModelId: agreement.priceModelId,
      startDate: agreement.startDate,
      endDate: agreement.endDate,
      monthlyRate: agreement.monthlyRate,
      notes: agreement.notes,
      status: agreement.status,
    })
    setIsDialogOpen(true)
  }

  const handleSave = async () => {
    Alert.success('Success', editingAgreement ? 'Agreement updated successfully' : 'Agreement added successfully')
    setIsDialogOpen(false)
    loadAgreements()
  }

  const handleDelete = async (agreement: Agreement) => {
    if (confirm('Delete this agreement?')) {
      Alert.success('Success', 'Agreement deleted successfully')
      loadAgreements()
    }
  }

  const columns = [
    {
      header: 'Vehicle',
      accessor: (row: Agreement) => {
        const vehicle = mockVehicles.find(v => v.id === row.vehicleId)
        return vehicle?.name || 'Unknown'
      },
    },
    {
      header: 'Driver',
      accessor: (row: Agreement) => {
        const driver = mockDrivers.find(d => d.id === row.driverId)
        return driver?.name || 'Unknown'
      },
    },
    {
      header: 'Start Date',
      accessor: (row: Agreement) => formatDate(row.startDate),
    },
    {
      header: 'End Date',
      accessor: (row: Agreement) => formatDate(row.endDate),
    },
    {
      header: 'Monthly Rate',
      accessor: (row: Agreement) => formatCurrency(row.monthlyRate),
    },
    {
      header: 'Status',
      cell: (row: Agreement) => (
        <Badge variant={row.status === 'active' ? 'success' : 'secondary'}>
          {row.status}
        </Badge>
      ),
    },
    {
      header: 'Actions',
      cell: (row: Agreement) => (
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
            <h1 className="text-3xl font-bold">Agreements</h1>
            <p className="text-muted-foreground">Manage rental agreements and contracts</p>
          </div>
          <Button onClick={handleAdd}>
            <Plus className="mr-2 h-4 w-4" />
            Add Agreement
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search agreements..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <DataTable data={filteredAgreements} columns={columns} />
          </CardContent>
        </Card>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingAgreement ? 'Edit Agreement' : 'Add New Agreement'}</DialogTitle>
            <DialogDescription>Create rental agreement between driver and vehicle</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="vehicleId">Vehicle *</Label>
                <Select value={formData.vehicleId} onValueChange={(value) => setFormData({ ...formData, vehicleId: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select vehicle" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockVehicles.map(vehicle => (
                      <SelectItem key={vehicle.id} value={vehicle.id}>
                        {vehicle.name} - {vehicle.plateNumber}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="driverId">Driver *</Label>
                <Select value={formData.driverId} onValueChange={(value) => setFormData({ ...formData, driverId: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select driver" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockDrivers.map(driver => (
                      <SelectItem key={driver.id} value={driver.id}>
                        {driver.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date *</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endDate">End Date *</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="priceModelId">Price Model</Label>
              <Select value={formData.priceModelId} onValueChange={(value) => setFormData({ ...formData, priceModelId: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select price model" />
                </SelectTrigger>
                <SelectContent>
                  {mockPriceModels.map(model => (
                    <SelectItem key={model.id} value={model.id}>
                      {model.name} - {formatCurrency(model.price)}/month
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="monthlyRate">Monthly Rate ($) *</Label>
              <Input
                id="monthlyRate"
                type="number"
                value={formData.monthlyRate}
                onChange={(e) => setFormData({ ...formData, monthlyRate: parseFloat(e.target.value) })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Input
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Additional notes..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  )
}


