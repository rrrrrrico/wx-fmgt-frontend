import { useEffect, useState } from 'react'
import { AppLayout } from '@/containers/layout/AppLayout'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { DataTable } from '@/components/table/DataTable'
import { maintenanceApi, Maintenance } from '@/apis/module_fleet_management/maintenance'
import { mockVehicles } from '@/apis/mock-data'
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

export default function MaintenancePage() {
  const [maintenanceRecords, setMaintenanceRecords] = useState<Maintenance[]>([])
  const [filteredRecords, setFilteredRecords] = useState<Maintenance[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingRecord, setEditingRecord] = useState<Maintenance | null>(null)
  const [formData, setFormData] = useState({
    vehicleId: '',
    type: '',
    date: new Date().toISOString().split('T')[0],
    expiration: '',
    notes: '',
    alert: false,
  })
  const [docs, setDocs] = useState<File[]>([])

  useEffect(() => {
    loadMaintenanceRecords()
  }, [])

  useEffect(() => {
    const filtered = maintenanceRecords.filter(record => {
      const vehicle = mockVehicles.find(v => v.id === record.vehicleId)
      return (
        vehicle?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.provider?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    })
    setFilteredRecords(filtered)
  }, [searchQuery, maintenanceRecords])

  const loadMaintenanceRecords = async () => {
    try {
      setIsLoading(true)
      const data = await maintenanceApi.getAll()
      setMaintenanceRecords(data)
      setFilteredRecords(data)
    } catch (error) {
      Alert.error('Error', 'Failed to load maintenance records')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAdd = () => {
    setEditingRecord(null)
    setFormData({
      vehicleId: '',
      type: '',
      date: new Date().toISOString().split('T')[0],
      expiration: '',
      notes: '',
      alert: false,
    })
    setDocs([])
    setIsDialogOpen(true)
  }

  const handleEdit = (record: Maintenance) => {
    setEditingRecord(record)
    setFormData({
      vehicleId: record.vehicleId,
      type: record.type,
      date: record.date,
      expiration: (record as any).expiration || '',
      notes: record.notes || '',
      alert: Boolean((record as any).alert),
    })
    setIsDialogOpen(true)
  }

  const handleSave = async () => {
    try {
      if (editingRecord) {
        await maintenanceApi.update(editingRecord.id, formData as any)
        Alert.success('Success', 'Maintenance record updated successfully')
      } else {
        await maintenanceApi.create(formData as any)
        Alert.success('Success', 'Maintenance record created successfully')
      }
      setIsDialogOpen(false)
      loadMaintenanceRecords()
    } catch (error) {
      Alert.error('Error', 'Failed to save maintenance record')
    }
  }

  const handleDelete = async (record: Maintenance) => {
    if (confirm('Are you sure you want to delete this maintenance record?')) {
      try {
        await maintenanceApi.delete(record.id)
        Alert.success('Success', 'Maintenance record deleted successfully')
        loadMaintenanceRecords()
      } catch (error) {
        Alert.error('Error', 'Failed to delete maintenance record')
      }
    }
  }

  const columns = [
    {
      header: 'Vehicle',
      accessor: (row: Maintenance) => {
        const vehicle = mockVehicles.find(v => v.id === row.vehicleId)
        return vehicle?.name || 'Unknown'
      },
    },
    {
      header: 'Maintenance Type',
      accessor: 'type' as keyof Maintenance,
    },
    {
      header: 'Date',
      accessor: (row: Maintenance) => formatDate(row.date),
    },
    {
      header: 'Expiration',
      accessor: (row: any) => row.expiration || '-',
    },
    {
      header: 'Alert',
      accessor: (row: any) => (
        <Badge variant={row.alert ? 'success' : 'destructive'}>{row.alert ? 'Yes' : 'No'}</Badge>
      ),
    },
    // columns trimmed to match requested layout
    {
      header: 'Actions',
      cell: (row: Maintenance) => (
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
            <h1 className="text-3xl font-bold">Maintenance</h1>
            <p className="text-muted-foreground">Track vehicle maintenance and repairs</p>
          </div>
          <Button onClick={handleAdd}>
            <Plus className="mr-2 h-4 w-4" />
            Log Maintenance
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search maintenance records..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <DataTable data={filteredRecords} columns={columns} />
          </CardContent>
        </Card>
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{editingRecord ? 'Edit Maintenance' : 'Create Maintenance'}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-6 py-2">
            {/* Basic Information */}
            <div>
              <div className="mb-2 text-sm font-medium">Basic Information</div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select value={formData.type} onValueChange={(v) => setFormData({ ...formData, type: v })}>
                    <SelectTrigger><SelectValue placeholder="Select Type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="repair">Repair</SelectItem>
                      <SelectItem value="inspection">Inspection</SelectItem>
                      <SelectItem value="insurance">Insurance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Vehicle</Label>
                  <Select value={formData.vehicleId} onValueChange={(v) => setFormData({ ...formData, vehicleId: v })}>
                    <SelectTrigger><SelectValue placeholder="Select an Option" /></SelectTrigger>
                    <SelectContent>
                      {mockVehicles.map(v => (<SelectItem key={v.id} value={v.id}>{v.name}</SelectItem>))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Maintenance Details */}
            <div>
              <div className="mb-2 text-sm font-medium">Maintenance Details</div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Expiration</Label>
                  <Input type="date" value={formData.expiration} onChange={(e) => setFormData({ ...formData, expiration: e.target.value })} />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label>Note</Label>
                  <textarea className="w-full rounded-md border border-input bg-background p-2 text-sm" rows={3} value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} />
                </div>
              </div>
            </div>

            {/* Documents */}
            <div>
              <div className="mb-2 text-sm font-medium">Documents</div>
              <div className="space-y-2">
                <Label>Documents</Label>
                <label htmlFor="maint-docs" className="inline-block cursor-pointer rounded-md border px-4 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground">Upload Images</label>
                <input id="maint-docs" type="file" multiple accept="image/png,image/jpeg,application/pdf" className="hidden" onChange={(e)=>setDocs(Array.from(e.target.files||[]))} />
                {docs.length>0 && (<ul className="list-disc pl-5 text-sm">{docs.map((f,i)=>(<li key={i}>{f.name}</li>))}</ul>)}
              </div>
            </div>

            {/* Alert */}
            <div>
              <div className="mb-2 text-sm font-medium">Alert</div>
              <label className="flex items-center gap-3">
                <span className="text-sm">Alert</span>
                <input type="checkbox" checked={formData.alert} onChange={(e)=>setFormData({...formData, alert: e.target.checked})} />
              </label>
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

