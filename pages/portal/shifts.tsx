import { useEffect, useState } from 'react'
import { DriverPortalLayout } from '@/containers/layout/DriverPortalLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { DataTable } from '@/components/table/DataTable'
import { mockShifts, mockDrivers, mockVehicles } from '@/apis/mock-data'
import { formatDate, formatCurrency } from '@/lib/utils'
import { Calendar } from 'lucide-react'

export default function DriverShiftsPage() {
  const currentDriver = mockDrivers[0]
  const myShifts = mockShifts.filter(s => s.driverId === currentDriver.id)

  const columns = [
    {
      header: 'Date',
      accessor: (row: any) => formatDate(row.date),
    },
    {
      header: 'Vehicle',
      accessor: (row: any) => {
        const vehicle = mockVehicles.find(v => v.id === row.vehicleId)
        return vehicle?.name || 'Unknown'
      },
    },
    {
      header: 'Time',
      accessor: (row: any) => `${row.startTime} - ${row.endTime}`,
    },
    {
      header: 'Status',
      cell: (row: any) => {
        const statusColors: Record<string, any> = {
          scheduled: 'secondary',
          in_progress: 'warning',
          completed: 'success',
          cancelled: 'destructive',
        }
        return (
          <Badge variant={statusColors[row.status]}>
            {row.status.replace('_', ' ')}
          </Badge>
        )
      },
    },
    {
      header: 'Distance',
      accessor: (row: any) => row.distance ? `${row.distance} km` : '-',
    },
    {
      header: 'Earnings',
      accessor: (row: any) => row.revenue ? formatCurrency(row.revenue) : '-',
    },
  ]

  return (
    <DriverPortalLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Calendar className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">My Shifts</h1>
            <p className="text-muted-foreground">View your shift schedule and history</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Shifts</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable data={myShifts} columns={columns} />
          </CardContent>
        </Card>
      </div>
    </DriverPortalLayout>
  )
}

