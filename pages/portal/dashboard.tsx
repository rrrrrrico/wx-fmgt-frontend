import { useEffect, useState } from 'react'
import { DriverPortalLayout } from '@/containers/layout/DriverPortalLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockShifts, mockDrivers } from '@/apis/mock-data'
import { Calendar, DollarSign, TrendingUp, Clock, Award } from 'lucide-react'
import { DataTable } from '@/components/table/DataTable'
import { formatCurrency, formatDate } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function DriverDashboard() {
  // Simulate current driver's data
  const currentDriver = mockDrivers[0]
  const myShifts = mockShifts.filter(s => s.driverId === currentDriver.id)
  
  const todayShifts = myShifts.filter(s => s.date === new Date().toISOString().split('T')[0])
  const upcomingShifts = myShifts.filter(s => s.status === 'scheduled')
  
  const totalEarnings = myShifts.reduce((sum, shift) => sum + (shift.revenue || 0), 0)
  const totalDistance = myShifts.reduce((sum, shift) => sum + (shift.distance || 0), 0)

  const statCards = [
    {
      title: 'Today\'s Shifts',
      value: todayShifts.length,
      subtitle: 'Active today',
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-950',
    },
    {
      title: 'Total Earnings',
      value: formatCurrency(totalEarnings),
      subtitle: 'This month',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-950',
    },
    {
      title: 'Total Distance',
      value: `${totalDistance} km`,
      subtitle: 'This month',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-950',
    },
    {
      title: 'Rating',
      value: `★ ${currentDriver.rating}`,
      subtitle: 'Your average rating',
      icon: Award,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-950',
    },
  ]

  const shiftColumns = [
    {
      header: 'Date',
      accessor: (row: any) => formatDate(row.date),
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
      header: 'Revenue',
      accessor: (row: any) => row.revenue ? formatCurrency(row.revenue) : '-',
    },
  ]

  return (
    <DriverPortalLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {currentDriver.name}!</h1>
          <p className="text-muted-foreground">
            Here's your performance overview and upcoming shifts.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {statCards.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <div className={`${stat.bgColor} p-2 rounded-lg`}>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.subtitle}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Today's Schedule */}
        {todayShifts.length > 0 && (
          <Card className="border-l-4 border-l-primary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Today's Schedule
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {todayShifts.map((shift) => (
                  <div
                    key={shift.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-secondary"
                  >
                    <div>
                      <p className="font-medium">{shift.startTime} - {shift.endTime}</p>
                      <p className="text-sm text-muted-foreground">{shift.notes}</p>
                    </div>
                    <Badge variant={shift.status === 'in_progress' ? 'warning' : 'success'}>
                      {shift.status.replace('_', ' ')}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Upcoming Shifts */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Upcoming Shifts</CardTitle>
            <Link href="/portal/shifts">
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {upcomingShifts.length > 0 ? (
              <DataTable
                data={upcomingShifts}
                columns={shiftColumns}
              />
            ) : (
              <div className="flex min-h-[200px] items-center justify-center rounded-md border border-dashed">
                <p className="text-sm text-muted-foreground">No upcoming shifts</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Performance Overview */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Completed Shifts</span>
                    <span className="text-sm font-bold">{myShifts.filter(s => s.status === 'completed').length}</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className="bg-green-600 rounded-full h-2 transition-all"
                      style={{ width: '85%' }}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Shifts</p>
                    <p className="text-2xl font-bold">{currentDriver.totalShifts}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">This Month</p>
                    <p className="text-2xl font-bold">{myShifts.length}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Driver Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">License Number</span>
                  <span className="text-sm font-medium">{currentDriver.licenseNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">License Class</span>
                  <span className="text-sm font-medium">{currentDriver.licenseClass}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">License Expiry</span>
                  <span className="text-sm font-medium">{formatDate(currentDriver.licenseExpiry)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Phone</span>
                  <span className="text-sm font-medium">{currentDriver.phone}</span>
                </div>
                <Link href="/portal/profile" className="block pt-2">
                  <Button variant="outline" className="w-full">
                    View Full Profile
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DriverPortalLayout>
  )
}

