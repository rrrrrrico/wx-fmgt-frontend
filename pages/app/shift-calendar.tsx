import { useMemo, useState } from 'react'
import { AppLayout } from '@/containers/layout/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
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
import { mockVehicles, mockVehicleGroups, mockDrivers, mockPriceModels } from '@/apis/mock-data'
import { Alert } from '@/lib/alert'

type DaySlot = 'Morning Shift' | 'Full Day Shift' | 'Night Shift'

const daySlots: DaySlot[] = ['Full Day Shift', 'Morning Shift', 'Night Shift']

function getWeekDays(anchor: string, locale: string): { label: string; date: string }[] {
  const start = new Date(anchor)
  // Move to Sunday of the week
  const day = start.getDay()
  const diff = start.getDate() - day
  const sunday = new Date(start)
  sunday.setDate(diff)
  const days: { label: string; date: string }[] = []
  for (let i = 0; i < 7; i++) {
    const d = new Date(sunday)
    d.setDate(sunday.getDate() + i)
    const label = new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(d)
    days.push({ label, date: d.toISOString().slice(0, 10) })
  }
  return days
}

export default function ShiftCalendarPage() {
  const [anchorDate, setAnchorDate] = useState<string>(() => new Date().toISOString().slice(0, 10))
  const [query, setQuery] = useState('')
  const [groupId, setGroupId] = useState<string>('all')
  const [pageSize, setPageSize] = useState<number>(10)
  const [page, setPage] = useState<number>(1)

  const LOCALE = 'en-US'
  const days = useMemo(() => getWeekDays(anchorDate, LOCALE), [anchorDate])

  const filteredVehicles = useMemo(() => {
    let list = mockVehicles
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(v => v.name.toLowerCase().includes(q) || v.plateNumber.toLowerCase().includes(q))
    }
    if (groupId !== 'all') list = list.filter(v => v.groupId === groupId)
    return list
  }, [query, groupId])

  const totalPages = Math.max(1, Math.ceil(filteredVehicles.length / pageSize))
  const currentVehicles = filteredVehicles.slice((page - 1) * pageSize, page * pageSize)

  // Create Shift dialog state
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selected, setSelected] = useState<{ vehicleId: string; date: string; slot: DaySlot } | null>(null)
  const [form, setForm] = useState({
    date: '',
    shiftType: 'Morning Shift' as DaySlot,
    driverId: 'none',
    priceModelId: mockPriceModels[0]?.id || 'none',
    price: 0,
    remarks: '',
  })
  const [files, setFiles] = useState<File[]>([])
  const [created, setCreated] = useState<Record<string, {
    vehicleId: string
    date: string
    slot: DaySlot
    driverId: string
    priceModelId: string
    price: number
    remarks: string
  }>>({})
  const [isUpdate, setIsUpdate] = useState(false)

  const openCreate = (vehicleId: string, date: string, slot: DaySlot) => {
    setSelected({ vehicleId, date, slot })
    const key = slotKey(vehicleId, date, slot)
    const existing = created[key]
    if (existing) {
      // Update mode, preload values
      setForm({
        date: existing.date,
        shiftType: existing.slot,
        driverId: existing.driverId,
        priceModelId: existing.priceModelId,
        price: existing.price,
        remarks: existing.remarks,
      })
      setIsUpdate(true)
    } else {
      setForm((prev) => ({
        ...prev,
        date,
        shiftType: slot,
        priceModelId: mockPriceModels[0]?.id || 'none',
        price: derivePrice(slot, mockPriceModels[0]?.id || 'none'),
        driverId: 'none',
        remarks: '',
      }))
      setIsUpdate(false)
    }
    setDialogOpen(true)
  }

  function derivePrice(slot: DaySlot, priceModelId: string): number {
    const model = mockPriceModels.find(m => m.id === priceModelId)
    if (!model) return 0
    // Simple mapping demo: morning 3, night 3.5, full 6 when using default labels; otherwise use model.price
    if (slot === 'Morning Shift') return Math.round((model.price * 0.25) * 100) / 100
    if (slot === 'Night Shift') return Math.round((model.price * 0.29) * 100) / 100
    return Math.round((model.price * 0.5) * 100) / 100
  }

  function slotKey(vehicleId: string, date: string, slot: DaySlot): string {
    return `${vehicleId}|${date}|${slot}`
  }

  return (
    <AppLayout>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Shift Calendar</h1>
          <div className="flex items-center gap-2">
            <input
              type="date"
              value={anchorDate}
              onChange={(e) => { setAnchorDate(e.target.value); setPage(1) }}
              className="flex h-9 rounded-md border border-input bg-background px-3 text-sm"
            />
            <Input
              placeholder="Search Vehicles"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1) }}
              className="w-64"
            />
            <Select value={groupId} onValueChange={(v) => { setGroupId(v); setPage(1) }}>
              <SelectTrigger className="w-56">
                <SelectValue placeholder="Vehicle Group" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Groups</SelectItem>
                {mockVehicleGroups.map(g => (
                  <SelectItem key={g.id} value={g.id}>{g.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                aria-label="Previous week"
                className="h-8 w-8 rounded-md border hover:bg-accent hover:text-accent-foreground"
                onClick={() => {
                  const d = new Date(anchorDate)
                  d.setDate(d.getDate() - 7)
                  setAnchorDate(d.toISOString().slice(0, 10))
                  setPage(1)
                }}
              >
                ‹
              </button>
              <CardTitle className="whitespace-nowrap">
                {new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'long' }).format(new Date(days[0].date))}
                {' - '}
                {new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(days[6].date))}
              </CardTitle>
              <button
                aria-label="Next week"
                className="h-8 w-8 rounded-md border hover:bg-accent hover:text-accent-foreground"
                onClick={() => {
                  const d = new Date(anchorDate)
                  d.setDate(d.getDate() + 7)
                  setAnchorDate(d.toISOString().slice(0, 10))
                  setPage(1)
                }}
              >
                ›
              </button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Header row */}
            <div className="grid" style={{ gridTemplateColumns: '160px repeat(7, 1fr)' }}>
              <div className="text-sm font-medium px-3 py-2">Vehicle</div>
              {days.map((d) => (
                <div key={d.date} className="text-center px-3 py-2">
                  <div className="text-sm font-medium">{d.label}</div>
                  <div className="text-xs text-muted-foreground">
                    {new Intl.DateTimeFormat(LOCALE, { month: 'short', day: '2-digit' }).format(new Date(d.date))}
                  </div>
                </div>
              ))}
            </div>

            {/* Rows */}
            <div className="divide-y">
              {currentVehicles.map((v) => (
                <div key={v.id} className="grid items-stretch" style={{ gridTemplateColumns: '160px repeat(7, 1fr)' }}>
                  <div className="px-3 py-3 text-sm">
                    <div className="font-medium">{v.name}</div>
                    <div className="text-xs text-muted-foreground">{v.plateNumber}</div>
                  </div>
                  {days.map((d) => (
                    <div key={d.date} className="px-2 py-2">
                      <div className="grid gap-2" style={{ gridTemplateRows: 'repeat(3, minmax(44px, auto))' }}>
                        {daySlots.map((slot) => {
                          const key = slotKey(v.id, d.date, slot)
                          const isCreated = Boolean(created[key])
                          const color =
                            slot === 'Full Day Shift' ? 'bg-sky-200 dark:bg-sky-900/50 border-sky-400'
                            : slot === 'Morning Shift' ? 'bg-amber-200 dark:bg-amber-900/50 border-amber-400'
                            : 'bg-indigo-200 dark:bg-indigo-900/50 border-indigo-400'
                          return (
                            <button
                              key={slot}
                              className={`relative flex items-center justify-center rounded-md border text-xs transition-colors ${isCreated ? color + ' text-foreground ring-1 ring-offset-1 ring-offset-background' : 'text-muted-foreground bg-muted/40 hover:bg-accent hover:text-accent-foreground'}`}
                              onClick={() => openCreate(v.id, d.date, slot)}
                            >
                              {slot}
                              {isCreated && (
                                <span
                                  className="absolute right-1 top-1 inline-flex h-4 w-4 items-center justify-center rounded-sm bg-background/80 text-[10px]"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    const k = slotKey(v.id, d.date, slot)
                                    setCreated((prev) => {
                                      const clone = { ...prev }
                                      delete clone[k]
                                      return clone
                                    })
                                  }}
                                  title="Cancel shift"
                                >
                                  ×
                                </span>
                              )}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 pt-4">
              <span className="text-sm">Per Page:</span>
              <select
                value={pageSize}
                onChange={(e) => { setPageSize(parseInt(e.target.value, 10)); setPage(1) }}
                className="h-8 rounded-md border border-input bg-background px-2 text-sm"
              >
                {[10, 20, 30].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
              <div className="ml-4 flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).slice(0, 10).map(n => (
                  <button
                    key={n}
                    onClick={() => setPage(n)}
                    className={`h-8 w-8 rounded-md border text-xs ${n === page ? 'bg-primary text-primary-foreground' : 'bg-background'}`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Create Shift Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-xl">
            <DialogHeader>
              <DialogTitle>{isUpdate ? 'Update Shift' : 'Create Shift'}</DialogTitle>
              <DialogDescription>Fill in details to schedule a shift.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-2">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="shiftType">Shift Type</Label>
                <Select value={form.shiftType} onValueChange={(v) => setForm({ ...form, shiftType: v as DaySlot, price: derivePrice(v as DaySlot, form.priceModelId) })}>
                  <SelectTrigger id="shiftType">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {daySlots.map(s => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="driver">Driver</Label>
                <Select value={form.driverId} onValueChange={(v) => setForm({ ...form, driverId: v })}>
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
                <Label htmlFor="priceModel">Price Model</Label>
                <Select
                  value={form.priceModelId}
                  onValueChange={(v) => setForm({ ...form, priceModelId: v, price: derivePrice(form.shiftType, v) })}
                >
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
                <Input id="price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: parseFloat(e.target.value || '0') })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="remarks">Remarks</Label>
                <Input id="remarks" placeholder="Enter remarks..." value={form.remarks} onChange={(e) => setForm({ ...form, remarks: e.target.value })} />
              </div>
              {/* Upload */}
              <div className="space-y-2">
                <Label>Picture / PDF</Label>
                <label
                  htmlFor="shift-upload"
                  className="block cursor-pointer rounded-md border p-6 text-center text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                >
                  Click to upload (PNG, JPG, JPEG, PDF)
                </label>
                <input
                  id="shift-upload"
                  type="file"
                  multiple
                  accept="image/png,image/jpeg,application/pdf"
                  className="hidden"
                  onChange={(e) => {
                    const selected = Array.from(e.target.files || [])
                    setFiles(selected)
                  }}
                />
                {files.length > 0 && (
                  <ul className="list-disc pl-5 text-sm">
                    {files.map((f, i) => (
                      <li key={i}>{f.name}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button
                onClick={() => {
                  if (selected) {
                    const key = slotKey(selected.vehicleId, selected.date, selected.slot)
                    setCreated((prev) => ({
                      ...prev,
                      [key]: {
                        vehicleId: selected.vehicleId,
                        date: form.date,
                        slot: form.shiftType,
                        driverId: form.driverId,
                        priceModelId: form.priceModelId,
                        price: form.price,
                        remarks: form.remarks,
                      },
                    }))
                  }
                  Alert.success(isUpdate ? 'Updated' : 'Created', `Shift ${isUpdate ? 'updated' : 'created'} (mock).`)
                  setDialogOpen(false)
                  setFiles([])
                }}
              >
                {isUpdate ? 'Update' : 'Create'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  )
}


