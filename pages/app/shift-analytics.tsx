import { useMemo, useState } from 'react'
import { AppLayout } from '@/containers/layout/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { mockShifts, mockVehicles, mockDrivers } from '@/apis/mock-data'

type GroupBy = 'day' | 'week' | 'month'

interface Row {
  key: string
  date: string
  weekOfYear: number
  month: string
  dayOfWeek: string
  vehiclePlate?: string
  driverName?: string
  totalRent: number
}

function formatCurrency(n: number) { return n.toLocaleString(undefined, { style: 'currency', currency: 'USD' }) }

function getWeekNumber(date: Date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
  const dayNum = d.getUTCDay() || 7
  d.setUTCDate(d.getUTCDate() + 4 - dayNum)
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1))
  return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7)
}

export default function ShiftAnalyticsPage() {
  const [groupBy, setGroupBy] = useState<GroupBy>('day')
  const [startDate, setStartDate] = useState<string>('2024-01-01')
  const [endDate, setEndDate] = useState<string>('2024-03-31')
  const [selectedPlate, setSelectedPlate] = useState<string>('all')
  const [selectedDriver, setSelectedDriver] = useState<string>('all')
  const [searchKey, setSearchKey] = useState<number>(0)

  const rows = useMemo<Row[]>(() => {
    const from = new Date(startDate)
    const to = new Date(endDate)
    const records = mockShifts.filter(s => {
      const d = new Date(s.date)
      if (d < from || d > to) return false
      if (selectedDriver !== 'all' && s.driverId !== selectedDriver) return false
      if (selectedPlate !== 'all') {
        const v = mockVehicles.find(v => v.id === s.vehicleId)
        if (!v || v.plateNumber !== selectedPlate) return false
      }
      return true
    })

    const map = new Map<string, Row>()
    for (const r of records) {
      const d = new Date(r.date)
      let key: string
      if (groupBy === 'month') key = `${d.getFullYear()}-${d.getMonth() + 1}`
      else if (groupBy === 'week') key = `${d.getFullYear()}-W${getWeekNumber(d)}`
      else key = d.toISOString().slice(0, 10)

      const vehicle = mockVehicles.find(v => v.id === r.vehicleId)
      const driver = mockDrivers.find(dr => dr.id === r.driverId)

      const monthName = d.toLocaleString('en', { month: 'long' }) + ' ' + d.getFullYear()
      const existing = map.get(key)
      const revenue = r.revenue || 0
      if (!existing) {
        map.set(key, {
          key,
          date: d.toISOString().slice(0, 10),
          weekOfYear: getWeekNumber(d),
          month: monthName,
          dayOfWeek: d.toLocaleString('en', { weekday: 'long' }),
          vehiclePlate: vehicle?.plateNumber,
          driverName: driver?.name,
          totalRent: revenue,
        })
      } else {
        existing.totalRent += revenue
      }
    }
    return Array.from(map.values()).sort((a, b) => a.date.localeCompare(b.date))
  }, [groupBy, startDate, endDate, selectedPlate, selectedDriver, searchKey])

  const exportCsv = () => {
    const header = ['Date', 'Week of Year', 'Month', 'Day of Week', 'Car Plate', 'Driver', 'Total Sum of Rent']
    const lines = rows.map(r => [r.date, r.weekOfYear, r.month, r.dayOfWeek, r.vehiclePlate || 'N/A', r.driverName || 'N/A', r.totalRent])
    const csv = [header, ...lines].map(l => l.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'shift-analytics.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const plates = Array.from(new Set(mockVehicles.map(v => v.plateNumber)))

  return (
    <AppLayout>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="capitalize">shift analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="text-xs mb-1">Group By</div>
                <Select value={groupBy} onValueChange={(v)=>setGroupBy(v as GroupBy)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="day">Day</SelectItem>
                    <SelectItem value="week">Week</SelectItem>
                    <SelectItem value="month">Month</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <div className="text-xs mb-1">Start Date</div>
                <Input type="date" value={startDate} onChange={(e)=>setStartDate(e.target.value)} />
              </div>
              <div>
                <div className="text-xs mb-1">End Date</div>
                <Input type="date" value={endDate} onChange={(e)=>setEndDate(e.target.value)} />
              </div>
            </div>
            <div className="mt-4">
              <Button onClick={()=>setSearchKey(k=>k+1)}>Search</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between w-full">
              <CardTitle>Analytics Results</CardTitle>
              <Button variant="outline" onClick={exportCsv}>Export Data</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="text-xs mb-1">Filter by Car Plate</div>
                <Select value={selectedPlate} onValueChange={setSelectedPlate}>
                  <SelectTrigger><SelectValue placeholder="All Car Plates" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Car Plates</SelectItem>
                    {plates.map(p => (<SelectItem key={p} value={p}>{p}</SelectItem>))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <div className="text-xs mb-1">Filter by Driver</div>
                <Select value={selectedDriver} onValueChange={setSelectedDriver}>
                  <SelectTrigger><SelectValue placeholder="All Drivers" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Drivers</SelectItem>
                    {mockDrivers.map(d => (<SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left border-b">
                    <th className="py-2 px-2">Date</th>
                    <th className="py-2 px-2">Week of Year</th>
                    <th className="py-2 px-2">Month</th>
                    <th className="py-2 px-2">Day of Week</th>
                    <th className="py-2 px-2">Car Plate</th>
                    <th className="py-2 px-2">Driver</th>
                    <th className="py-2 px-2">Total Sum of Rent</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(r => (
                    <tr key={r.key} className="border-b last:border-0">
                      <td className="py-2 px-2">{r.date}</td>
                      <td className="py-2 px-2">{r.weekOfYear}</td>
                      <td className="py-2 px-2">{r.month}</td>
                      <td className="py-2 px-2">{r.dayOfWeek}</td>
                      <td className="py-2 px-2">{r.vehiclePlate || 'N/A'}</td>
                      <td className="py-2 px-2">{r.driverName || 'N/A'}</td>
                      <td className="py-2 px-2">{formatCurrency(r.totalRent)}</td>
                    </tr>
                  ))}
                  {rows.length === 0 && (
                    <tr><td className="py-6 text-center" colSpan={7}>No data</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}


