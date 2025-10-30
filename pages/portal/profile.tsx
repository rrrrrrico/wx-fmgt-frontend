import { DriverPortalLayout } from '@/containers/layout/DriverPortalLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { mockDrivers } from '@/apis/mock-data'
import { getInitials, formatDate } from '@/lib/utils'
import { User, Mail, Phone, CreditCard, Calendar, Award } from 'lucide-react'

export default function DriverProfilePage() {
  const currentDriver = mockDrivers[0]

  return (
    <DriverPortalLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">My Profile</h1>
          <p className="text-muted-foreground">View and update your profile information</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle>Profile Photo</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
              <Avatar className="h-32 w-32">
                <AvatarFallback className="text-3xl">
                  {getInitials(currentDriver.name)}
                </AvatarFallback>
              </Avatar>
              <Button variant="outline" size="sm">Change Photo</Button>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <Input id="name" defaultValue={currentDriver.name} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <Input id="email" type="email" defaultValue={currentDriver.email} />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <Input id="phone" defaultValue={currentDriver.phone} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" defaultValue={currentDriver.address} />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>License Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label>License Number</Label>
                <div className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                  <p className="text-sm font-medium">{currentDriver.licenseNumber}</p>
                </div>
              </div>
              <div className="space-y-2">
                <Label>License Class</Label>
                <p className="text-sm font-medium">{currentDriver.licenseClass}</p>
              </div>
              <div className="space-y-2">
                <Label>Expiry Date</Label>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <p className="text-sm font-medium">{formatDate(currentDriver.licenseExpiry)}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Performance Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="text-center">
                <Award className="h-8 w-8 mx-auto mb-2 text-yellow-600" />
                <p className="text-3xl font-bold">★ {currentDriver.rating}</p>
                <p className="text-sm text-muted-foreground">Average Rating</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold">{currentDriver.totalShifts}</p>
                <p className="text-sm text-muted-foreground">Total Shifts</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold">{currentDriver.totalDistance?.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Total Distance (km)</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-4">
          <Button variant="outline">Cancel</Button>
          <Button>Save Changes</Button>
        </div>
      </div>
    </DriverPortalLayout>
  )
}

