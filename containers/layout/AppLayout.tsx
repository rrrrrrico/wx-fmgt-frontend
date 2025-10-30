import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useAuth } from '@/contexts/auth.context'
import { useTheme } from '@/contexts/theme.context'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  LayoutDashboard,
  Car,
  Users,
  Calendar,
  Wrench,
  AlertCircle,
  FileText,
  Settings,
  Menu,
  X,
  Moon,
  Sun,
  LogOut,
  Building2,
  FolderTree,
  Receipt,
  DollarSign,
  ChevronDown,
  ChevronRight,
} from 'lucide-react'
import { getInitials } from '@/lib/utils'
import { cn } from '@/lib/utils'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'

interface AppLayoutProps {
  children: React.ReactNode
}

const navigation = [
  { name: 'Dashboard', href: '/app/dashboard', icon: LayoutDashboard },
  { name: 'Vehicles', href: '/app/vehicles', icon: Car },
  { name: 'Drivers', href: '/app/drivers', icon: Users },
  { name: 'Shifts', href: '/app/shifts', icon: Calendar },
  { name: 'Maintenance', href: '/app/maintenance', icon: Wrench },
  { name: 'Accidents', href: '/app/accidents', icon: AlertCircle },
  { name: 'Owners', href: '/app/owners', icon: Building2 },
  { name: 'Agreements', href: '/app/agreements', icon: Receipt },
  { name: 'Vehicle Groups', href: '/app/vehicle-groups', icon: FolderTree },
  { name: 'Price Models', href: '/app/price-models', icon: DollarSign },
  { name: 'Reports', href: '/app/reports', icon: FileText },
]

export function AppLayout({ children }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [expandedSection, setExpandedSection] = useState<string | null>('main')
  const { user, logout } = useAuth()
  const { theme, setTheme, actualTheme } = useTheme()
  const router = useRouter()

  const toggleTheme = () => {
    setTheme(actualTheme === 'dark' ? 'light' : 'dark')
  }

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  // Group navigation items
  const navigationGroups = [
    {
      name: 'Main',
      items: [
        { name: 'Dashboard', href: '/app/dashboard', icon: LayoutDashboard },
        { name: 'Reports', href: '/app/reports', icon: FileText },
      ]
    },
    {
      name: 'Fleet',
      items: [
        { name: 'Vehicles', href: '/app/vehicles', icon: Car },
        { name: 'Drivers', href: '/app/drivers', icon: Users },
        { name: 'Vehicle Groups', href: '/app/vehicle-groups', icon: FolderTree },
        { name: 'Owners', href: '/app/owners', icon: Building2 },
      ]
    },
    {
      name: 'Operations',
      items: [
        { name: 'Shift Calendar', href: '/app/shift-calendar', icon: Calendar },
        { name: 'Shifts', href: '/app/shifts', icon: Calendar },
        { name: 'Shift Analytics', href: '/app/shift-analytics', icon: FileText },
        { name: 'Agreements', href: '/app/agreements', icon: Receipt },
        { name: 'Maintenance', href: '/app/maintenance', icon: Wrench },
        { name: 'Accidents', href: '/app/accidents', icon: AlertCircle },
      ]
    },
    {
      name: 'Settings',
      items: [
        { name: 'Price Models', href: '/app/price-models', icon: DollarSign },
        { name: 'Settings', href: '/app/settings', icon: Settings },
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile sidebar */}
      <div
        className={cn(
          'fixed inset-0 z-50 bg-black/50 lg:hidden',
          sidebarOpen ? 'block' : 'hidden'
        )}
        onClick={() => setSidebarOpen(false)}
      />
      
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 bg-card border-r transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo - Elster style compact */}
          <div className="flex h-14 items-center justify-between px-4 border-b">
            <Link href="/app/dashboard" className="flex items-center gap-2">
              <Car className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">WX Fleet</span>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation with accordion sections */}
          <nav className="flex-1 overflow-y-auto py-2">
            {navigationGroups.map((group) => {
              const isExpanded = expandedSection === group.name
              return (
                <div key={group.name} className="mb-1">
                  <button
                    onClick={() => toggleSection(group.name)}
                    className="w-full flex items-center justify-between px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider hover:text-foreground transition-colors"
                  >
                    <span>{group.name}</span>
                    {isExpanded ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </button>
                  
                  {isExpanded && (
                    <div className="space-y-0.5 px-2">
                      {group.items.map((item) => {
                        const isActive = router.pathname === item.href
                        return (
                          <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                              'flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                              isActive
                                ? 'bg-primary text-primary-foreground'
                                : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                            )}
                          >
                            <item.icon className="h-4 w-4" />
                            {item.name}
                          </Link>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar - Elster style compact */}
        <header className="sticky top-0 z-40 flex h-14 items-center gap-2 border-b bg-card px-3 shadow-sm">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>

          <div className="flex-1" />

          <div className="flex items-center gap-1">
            <LanguageSwitcher />
            
            <Button variant="ghost" size="icon" onClick={toggleTheme} className="h-9 w-9">
              {actualTheme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full p-0">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={user?.avatar} alt={user?.name} />
                    <AvatarFallback className="text-xs">{getInitials(user?.name || 'U')}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user?.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user?.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => router.push('/app/profile')}>
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push('/app/settings')}>
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page content - Elster style compact padding */}
        <main className="p-4">{children}</main>
      </div>
    </div>
  )
}

