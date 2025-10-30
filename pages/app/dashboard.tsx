import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import useTranslation from 'next-translate/useTranslation'
import { useAuth } from '@/contexts/auth.context'
import { AppLayout } from '@/containers/layout/AppLayout'
import { PageLoader } from '@/components/Loader'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockDashboardStats, mockVehicles, mockDrivers, mockShifts, mockAccidents } from '@/apis/mock-data'
import { Car, Users, Calendar, DollarSign, TrendingUp, AlertCircle } from 'lucide-react'
import { DataTable } from '@/components/table/DataTable'
import { formatCurrency, formatDate } from '@/lib/utils'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Dashboard() {
  const { t } = useTranslation('fleet')
  const router = useRouter()
  const { isAuthenticated, isLoading } = useAuth()
  const [stats, setStats] = useState(mockDashboardStats)
  const [recentShifts, setRecentShifts] = useState(mockShifts.slice(0, 5))
  const [mounted, setMounted] = useState(false)
  const [startDate, setStartDate] = useState<string>(() => {
    const d = new Date()
    d.setDate(d.getDate() - 30)
    return d.toISOString().slice(0, 10)
  })
  const [endDate, setEndDate] = useState<string>(() => new Date().toISOString().slice(0, 10))

  // Derived metrics by date range
  const filteredShifts = mockShifts.filter((s) => {
    const d = new Date(s.date)
    return d >= new Date(startDate) && d <= new Date(endDate)
  })
  const filteredAccidents = mockAccidents.filter((a) => {
    const d = new Date(a.date)
    return d >= new Date(startDate) && d <= new Date(endDate)
  })
  const rangeShiftCount = filteredShifts.length
  const rangeAccidentCount = filteredAccidents.length
  const rangeShiftIncome = filteredShifts.reduce((sum, s) => sum + (s.revenue || 0), 0)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    // Redirect to login if not authenticated (only after client-side mount)
    if (mounted && !isLoading && !isAuthenticated) {
      router.push('/auth/admin/login')
    }
  }, [mounted, isAuthenticated, isLoading, router])

  // Show loader during SSR or initial load
  if (!mounted || isLoading) {
    return <PageLoader />
  }

  if (!isAuthenticated) {
    return null
  }

  const statCards = [
    {
      title: t('total_vehicles'),
      value: stats.totalVehicles,
      subtitle: `${stats.activeVehicles} ${t('common:status')}`,
      icon: Car,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-950',
    },
    {
      title: t('total_drivers'),
      value: stats.totalDrivers,
      subtitle: `${stats.activeDrivers} ${t('common:status')}`,
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-950',
    },
    {
      title: 'Today\'s Shifts',
      value: stats.todayShifts,
      subtitle: `${stats.completedShifts} completed`,
      icon: Calendar,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-950',
    },
    {
      title: 'Monthly Revenue',
      value: formatCurrency(stats.monthlyRevenue),
      subtitle: '+12.5% from last month',
      icon: DollarSign,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950',
    },
  ]

  const shiftColumns = [
    {
      header: 'Driver',
      accessor: (row: any) => {
        const driver = mockDrivers.find(d => d.id === row.driverId)
        return driver?.name || 'Unknown'
      },
    },
    {
      header: 'Vehicle',
      accessor: (row: any) => {
        const vehicle = mockVehicles.find(v => v.id === row.vehicleId)
        return vehicle?.name || 'Unknown'
      },
    },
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
      header: 'Revenue',
      accessor: (row: any) => formatCurrency(row.revenue || 0),
    },
  ]

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">{t('dashboard')}</h1>
          <p className="text-muted-foreground">
            {t('common:welcome')}! Here's what's happening with your fleet today.
          </p>
        </div>

        {/* KPI with date range controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="text-sm font-medium">Range</div>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="flex h-9 rounded-md border border-input bg-background px-3 text-sm"
          />
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="flex h-9 rounded-md border border-input bg-background px-3 text-sm"
          />
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Shift Count */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Shift Count</CardTitle>
              <div className="bg-blue-50 dark:bg-blue-950 p-2 rounded-lg">
                <Calendar className="h-4 w-4 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{rangeShiftCount}</div>
              <p className="text-xs text-muted-foreground">Within selected range</p>
            </CardContent>
          </Card>

          {/* Accident Count */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Accident Count</CardTitle>
              <div className="bg-orange-50 dark:bg-orange-950 p-2 rounded-lg">
                <AlertCircle className="h-4 w-4 text-orange-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{rangeAccidentCount}</div>
              <p className="text-xs text-muted-foreground">Within selected range</p>
            </CardContent>
          </Card>

          {/* Shift Income */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Shift Income</CardTitle>
              <div className="bg-emerald-50 dark:bg-emerald-950 p-2 rounded-lg">
                <DollarSign className="h-4 w-4 text-emerald-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(rangeShiftIncome)}</div>
              <p className="text-xs text-muted-foreground">Within selected range</p>
            </CardContent>
          </Card>
        </div>

        {/* Overview cards */}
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

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-4">
            <Link href="/app/vehicles?action=new">
              <Button>
                <Car className="mr-2 h-4 w-4" />
                Add Vehicle
              </Button>
            </Link>
            <Link href="/app/drivers?action=new">
              <Button variant="outline">
                <Users className="mr-2 h-4 w-4" />
                Add Driver
              </Button>
            </Link>
            <Link href="/app/shifts?action=new">
              <Button variant="outline">
                <Calendar className="mr-2 h-4 w-4" />
                Schedule Shift
              </Button>
            </Link>
            <Link href="/app/maintenance?action=new">
              <Button variant="outline">
                <AlertCircle className="mr-2 h-4 w-4" />
                Log Maintenance
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Recent Shifts */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Shifts</CardTitle>
            <Link href="/app/shifts">
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <DataTable
              data={recentShifts}
              columns={shiftColumns}
            />
          </CardContent>
        </Card>

        {/* Fleet Utilization */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Fleet Utilization</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Average Utilization</span>
                    <span className="text-sm font-bold">{stats.averageUtilization}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className="bg-primary rounded-full h-2 transition-all"
                      style={{ width: `${stats.averageUtilization}%` }}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Active Vehicles</p>
                    <p className="text-2xl font-bold">{stats.activeVehicles}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Maintenance</p>
                    <p className="text-2xl font-bold">{stats.pendingMaintenance}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top Performers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockDrivers.slice(0, 3).map((driver, index) => (
                  <div key={driver.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        {index + 1}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{driver.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {driver.totalShifts} shifts
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold">★ {driver.rating}</p>
                      <p className="text-xs text-muted-foreground">
                        {driver.totalDistance?.toLocaleString()} km
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

