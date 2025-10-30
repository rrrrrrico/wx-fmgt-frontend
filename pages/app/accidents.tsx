import { useEffect, useState } from 'react'
import { AppLayout } from '@/containers/layout/AppLayout'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { DataTable } from '@/components/table/DataTable'
import { mockVehicles, mockDrivers, mockAccidents } from '@/apis/mock-data'
import { Plus, Search, Edit, Trash } from 'lucide-react'
import { Alert } from '@/lib/alert'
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

interface AccidentRecord {
  id: string
  vehicleId: string
  driverId: string
  date: string
  time?: string
  location: string
  otherVehicle?: string
  status: 'open' | 'close'
}

export default function AccidentsPage() {
  const [records, setRecords] = useState<AccidentRecord[]>([])
  const [filtered, setFiltered] = useState<AccidentRecord[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editing, setEditing] = useState<AccidentRecord | null>(null)
  const [docs, setDocs] = useState<File[]>([])
  const [form, setForm] = useState<any>({
    vehicleId: '',
    driverId: '',
    date: new Date().toISOString().slice(0,10),
    time: '12:00',
    location: '',
    otherVehiclePlate: '',
    otherVehicleModel: '',
    otherVehicleColor: '',
    insuranceCompany: '',
    policyNumber: '',
    status: 'open',
    // passengers & witness, details, post-accident
    injuredPassengerNames: '',
    injuredPassengerAges: '',
    injuredPassengerContacts: '',
    witnessNames: '',
    witnessContacts: '',
    weather: '', road: '', visibility: '',
    drivingBefore: '', speedDuring: '',
    cause: '', damage: '',
    policeArrival: '', policeHandling: '',
    medicalCosts: '', repairStatus: '',
    claimProcess: '', responsibility: '',
  })

  useEffect(() => {
    // seed from mock
    const seed = mockAccidents.map((a, idx) => ({
      id: a.id,
      vehicleId: a.vehicleId,
      driverId: a.driverId,
      date: a.date,
      location: a.location || 'Kowloon',
      otherVehicle: `AB-70${idx}`,
      status: (idx % 2 === 0 ? 'close' : 'open') as 'open'|'close',
    }))
    setRecords(seed)
    setFiltered(seed)
  }, [])

  useEffect(() => {
    const q = searchQuery.toLowerCase()
    const res = records.filter(r => {
      const v = mockVehicles.find(v => v.id === r.vehicleId)?.name?.toLowerCase() || ''
      const d = mockDrivers.find(d => d.id === r.driverId)?.name?.toLowerCase() || ''
      return v.includes(q) || d.includes(q) || r.location.toLowerCase().includes(q)
    })
    setFiltered(res)
  }, [searchQuery, records])

  const handleAdd = () => {
    setEditing(null)
    setForm({ ...form, vehicleId: '', driverId: '', location: '', status: 'open' })
    setDocs([])
    setIsDialogOpen(true)
  }

  const handleEdit = (r: AccidentRecord) => {
    setEditing(r)
    setForm({ ...form, vehicleId: r.vehicleId, driverId: r.driverId, date: r.date, location: r.location, status: r.status })
    setIsDialogOpen(true)
  }

  const handleSave = () => {
    if (editing) {
      setRecords(prev => prev.map(p => p.id === editing.id ? { ...editing, ...form } : p))
      Alert.success('Updated', 'Accident report updated (mock).')
    } else {
      const id = String(Date.now())
      setRecords(prev => [{ id, otherVehicle: form.otherVehiclePlate, ...form }, ...prev])
      Alert.success('Created', 'Accident report created (mock).')
    }
    setIsDialogOpen(false)
  }

  const handleDelete = (r: AccidentRecord) => {
    if (!confirm('Delete this accident report?')) return
    setRecords(prev => prev.filter(p => p.id !== r.id))
    setFiltered(prev => prev.filter(p => p.id !== r.id))
    Alert.success('Deleted', 'Accident report deleted (mock).')
  }

  const columns = [
    {
      header: 'Vehicle',
      accessor: (row: AccidentRecord) => {
        const vehicle = mockVehicles.find(v => v.id === row.vehicleId)
        return vehicle ? `${vehicle.name}` : 'Unknown'
      },
    },
    {
      header: 'Driver',
      accessor: (row: AccidentRecord) => {
        const driver = mockDrivers.find(d => d.id === row.driverId)
        return driver ? driver.name : 'Unknown'
      },
    },
    { header: 'Time', accessor: (row: AccidentRecord) => row.date + (row.time ? ` ${row.time}` : '') },
    { header: 'Location', accessor: 'location' as keyof AccidentRecord },
    { header: 'Other Vehicle', accessor: (row: AccidentRecord) => row.otherVehicle || '-' },
    {
      header: 'Status',
      cell: (row: AccidentRecord) => (
        <Badge variant={row.status === 'open' ? 'success' : 'destructive'}>{row.status === 'open' ? 'Open' : 'Close'}</Badge>
      ),
    },
    {
      header: 'Actions',
      cell: (row: AccidentRecord) => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => handleEdit(row)}><Edit className="h-4 w-4" /></Button>
          <Button variant="ghost" size="sm" onClick={() => handleDelete(row)}><Trash className="h-4 w-4" /></Button>
        </div>
      )
    }
  ]

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Accident</h1>
          </div>
          <Button onClick={handleAdd}>
            <Plus className="mr-2 h-4 w-4" />
            Create Accident Report
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Type to search" value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} className="pl-10" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <DataTable data={filtered} columns={columns} />
          </CardContent>
        </Card>
      </div>

      {/* Create / Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-5xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? 'Edit Accident Report' : 'Create Accident Report'}</DialogTitle>
            <DialogDescription>Fill in the accident report details.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-2">
            {/* Basic Information */}
            <div>
              <div className="mb-2 text-sm font-medium">Basic Information</div>
              <div className="grid grid-cols-4 gap-4">
                <div className="space-y-2 col-span-2">
                  <Label>Vehicle</Label>
                  <Select value={form.vehicleId} onValueChange={(v)=>setForm({...form, vehicleId: v})}>
                    <SelectTrigger><SelectValue placeholder="Select an Option" /></SelectTrigger>
                    <SelectContent>
                      {mockVehicles.map(v => (<SelectItem key={v.id} value={v.id}>{v.name}</SelectItem>))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 col-span-2">
                  <Label>Driver</Label>
                  <Select value={form.driverId} onValueChange={(v)=>setForm({...form, driverId: v})}>
                    <SelectTrigger><SelectValue placeholder="Select an Option" /></SelectTrigger>
                    <SelectContent>
                      {mockDrivers.map(d => (<SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 col-span-2">
                  <Label>Date</Label>
                  <Input type="date" value={form.date} onChange={(e)=>setForm({...form, date: e.target.value})} />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label>Location</Label>
                  <Input value={form.location} onChange={(e)=>setForm({...form, location: e.target.value})} />
                </div>
              </div>
            </div>

            {/* Other Vehicle Information */}
            <div>
              <div className="mb-2 text-sm font-medium">Other Vehicle Information</div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2"><Label>Plate Number</Label><Input value={form.otherVehiclePlate} onChange={(e)=>setForm({...form, otherVehiclePlate: e.target.value})} /></div>
                <div className="space-y-2"><Label>Model</Label><Input value={form.otherVehicleModel} onChange={(e)=>setForm({...form, otherVehicleModel: e.target.value})} /></div>
                <div className="space-y-2"><Label>Color</Label><Input value={form.otherVehicleColor} onChange={(e)=>setForm({...form, otherVehicleColor: e.target.value})} /></div>
                <div className="space-y-2 col-span-3"><Label>Owner Info</Label><textarea className="w-full rounded-md border border-input bg-background p-2 text-sm" rows={2} value={form.otherOwnerInfo||''} onChange={(e)=>setForm({...form, otherOwnerInfo: e.target.value})} /></div>
              </div>
            </div>

            {/* Insurance Information */}
            <div>
              <div className="mb-2 text-sm font-medium">Insurance Information</div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Insurance Company</Label><Input value={form.insuranceCompany} onChange={(e)=>setForm({...form, insuranceCompany: e.target.value})} /></div>
                <div className="space-y-2"><Label>Policy Number</Label><Input value={form.policyNumber} onChange={(e)=>setForm({...form, policyNumber: e.target.value})} /></div>
              </div>
            </div>

            {/* Passenger and Witness Information */}
            <div>
              <div className="mb-2 text-sm font-medium">Passenger and Witness Information</div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Injured Passenger Names</Label><textarea className="w-full rounded-md border border-input bg-background p-2 text-sm" rows={2} value={form.injuredPassengerNames} onChange={(e)=>setForm({...form, injuredPassengerNames: e.target.value})} /></div>
                <div className="space-y-2"><Label>Injured Passenger Ages</Label><textarea className="w-full rounded-md border border-input bg-background p-2 text-sm" rows={2} value={form.injuredPassengerAges} onChange={(e)=>setForm({...form, injuredPassengerAges: e.target.value})} /></div>
                <div className="space-y-2"><Label>Injured Passenger Contacts</Label><textarea className="w-full rounded-md border border-input bg-background p-2 text-sm" rows={2} value={form.injuredPassengerContacts} onChange={(e)=>setForm({...form, injuredPassengerContacts: e.target.value})} /></div>
                <div className="space-y-2"><Label>Witness Names</Label><textarea className="w-full rounded-md border border-input bg-background p-2 text-sm" rows={2} value={form.witnessNames} onChange={(e)=>setForm({...form, witnessNames: e.target.value})} /></div>
                <div className="space-y-2"><Label>Witness Contacts</Label><textarea className="w-full rounded-md border border-input bg-background p-2 text-sm" rows={2} value={form.witnessContacts} onChange={(e)=>setForm({...form, witnessContacts: e.target.value})} /></div>
              </div>
            </div>

            {/* Accident Details */}
            <div>
              <div className="mb-2 text-sm font-medium">Accident Details</div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2"><Label>Weather Conditions</Label><Input value={form.weather} onChange={(e)=>setForm({...form, weather: e.target.value})} /></div>
                <div className="space-y-2"><Label>Road Conditions</Label><Input value={form.road} onChange={(e)=>setForm({...form, road: e.target.value})} /></div>
                <div className="space-y-2"><Label>Visibility Conditions</Label><Input value={form.visibility} onChange={(e)=>setForm({...form, visibility: e.target.value})} /></div>
                <div className="space-y-2 col-span-3"><Label>Driving Conditions Before</Label><textarea className="w-full rounded-md border border-input bg-background p-2 text-sm" rows={2} value={form.drivingBefore} onChange={(e)=>setForm({...form, drivingBefore: e.target.value})} /></div>
                <div className="space-y-2 col-span-3"><Label>Speed and Direction During</Label><textarea className="w-full rounded-md border border-input bg-background p-2 text-sm" rows={2} value={form.speedDuring} onChange={(e)=>setForm({...form, speedDuring: e.target.value})} /></div>
                <div className="space-y-2 col-span-2"><Label>Accident Cause Description</Label><textarea className="w-full rounded-md border border-input bg-background p-2 text-sm" rows={2} value={form.cause} onChange={(e)=>setForm({...form, cause: e.target.value})} /></div>
                <div className="space-y-2 col-span-1"><Label>Damage Extent</Label><textarea className="w-full rounded-md border border-input bg-background p-2 text-sm" rows={2} value={form.damage} onChange={(e)=>setForm({...form, damage: e.target.value})} /></div>
              </div>
            </div>

            {/* Post-Accident Information */}
            <div>
              <div className="mb-2 text-sm font-medium">Post-Accident Information</div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Police Arrival Time</Label><Input type="date" value={form.policeArrival} onChange={(e)=>setForm({...form, policeArrival: e.target.value})} /></div>
                <div className="space-y-2"><Label>Police Handling</Label><Input value={form.policeHandling} onChange={(e)=>setForm({...form, policeHandling: e.target.value})} /></div>
                <div className="space-y-2"><Label>Injured Passenger Medical Costs</Label><Input value={form.medicalCosts} onChange={(e)=>setForm({...form, medicalCosts: e.target.value})} /></div>
                <div className="space-y-2"><Label>Vehicle Repair Status</Label><Input value={form.repairStatus} onChange={(e)=>setForm({...form, repairStatus: e.target.value})} /></div>
                <div className="space-y-2"><Label>Insurance Claim Process</Label><Input value={form.claimProcess} onChange={(e)=>setForm({...form, claimProcess: e.target.value})} /></div>
                <div className="space-y-2"><Label>Responsibility Determination</Label><Input value={form.responsibility} onChange={(e)=>setForm({...form, responsibility: e.target.value})} /></div>
              </div>
            </div>

            {/* Documents */}
            <div>
              <div className="mb-2 text-sm font-medium">Documents</div>
              <label htmlFor="acc-docs" className="inline-block cursor-pointer rounded-md border px-4 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground">Upload Images</label>
              <input id="acc-docs" type="file" multiple accept="image/png,image/jpeg,application/pdf" className="hidden" onChange={(e)=>setDocs(Array.from(e.target.files||[]))} />
              {docs.length>0 && (<ul className="list-disc pl-5 text-sm">{docs.map((f,i)=>(<li key={i}>{f.name}</li>))}</ul>)}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={()=>setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editing ? 'Save' : 'Create'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  )
}

