import { useEffect, useState } from 'react'
import { AppLayout } from '@/containers/layout/AppLayout'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { DataTable } from '@/components/table/DataTable'
import { mockOwners } from '@/apis/mock-data'
import { Plus, Search, Edit, Trash, Building2 } from 'lucide-react'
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

interface Owner {
  id: string
  name: string
  email: string
  phone: string
  address: string
  type: 'company' | 'individual'
  businessLicense?: string
  vehicleCount: number
  driverCount: number
  status: string
  createdAt: string
}

export default function OwnersPage() {
  const [owners, setOwners] = useState<Owner[]>([])
  const [filteredOwners, setFilteredOwners] = useState<Owner[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingOwner, setEditingOwner] = useState<Owner | null>(null)
  const [formData, setFormData] = useState({
    // Basic
    salutation: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    // Address
    attention: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    zip: '',
    country: '',
    // ID Card
    idCardNumber: '',
    dateOfBirth: '',
    // Owner
    type: 'company' as 'company' | 'individual',
    businessLicense: '',
    status: 'active',
    avatar: '',
  })
  const [idDocs, setIdDocs] = useState<File[]>([])
  const [avatarFile, setAvatarFile] = useState<File | null>(null)

  useEffect(() => {
    loadOwners()
  }, [])

  useEffect(() => {
    const filtered = owners.filter(owner =>
      owner.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      owner.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      owner.phone.includes(searchQuery)
    )
    setFilteredOwners(filtered)
  }, [searchQuery, owners])

  const loadOwners = async () => {
    try {
      setIsLoading(true)
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      setOwners(mockOwners)
      setFilteredOwners(mockOwners)
    } catch (error) {
      Alert.error('Error', 'Failed to load owners')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAdd = () => {
    setEditingOwner(null)
    setFormData({
      salutation: '',
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      attention: '',
      address1: '',
      address2: '',
      city: '',
      state: '',
      zip: '',
      country: '',
      idCardNumber: '',
      dateOfBirth: '',
      type: 'company',
      businessLicense: '',
      status: 'active',
      avatar: '',
    })
    setIsDialogOpen(true)
  }

  const handleEdit = (owner: Owner) => {
    setEditingOwner(owner)
    setFormData({
      salutation: '',
      firstName: owner.name,
      lastName: '',
      email: owner.email,
      phone: owner.phone,
      attention: '',
      address1: owner.address,
      address2: '',
      city: '',
      state: '',
      zip: '',
      country: '',
      idCardNumber: '',
      dateOfBirth: '',
      type: owner.type,
      businessLicense: owner.businessLicense || '',
      status: owner.status,
      avatar: '',
    })
    setIsDialogOpen(true)
  }

  const handleSave = async () => {
    try {
      if (editingOwner) {
        Alert.success('Success', 'Owner updated successfully')
      } else {
        Alert.success('Success', 'Owner added successfully')
      }
      setIsDialogOpen(false)
      loadOwners()
    } catch (error) {
      Alert.error('Error', 'Failed to save owner')
    }
  }

  const handleDelete = async (owner: Owner) => {
    if (confirm(`Are you sure you want to delete ${owner.name}?`)) {
      try {
        Alert.success('Success', 'Owner deleted successfully')
        loadOwners()
      } catch (error) {
        Alert.error('Error', 'Failed to delete owner')
      }
    }
  }

  const columns = [
    {
      header: 'Name',
      accessor: 'name' as keyof Owner,
    },
    {
      header: 'Email',
      accessor: 'email' as keyof Owner,
    },
    {
      header: 'Phone',
      accessor: 'phone' as keyof Owner,
    },
    {
      header: 'Type',
      cell: (row: Owner) => (
        <Badge variant={row.type === 'company' ? 'secondary' : 'info'}>
          {row.type}
        </Badge>
      ),
    },
    {
      header: 'Vehicles',
      accessor: (row: Owner) => row.vehicleCount,
    },
    {
      header: 'Drivers',
      accessor: (row: Owner) => row.driverCount,
    },
    {
      header: 'Status',
      cell: (row: Owner) => {
        const statusColors: Record<string, any> = {
          active: 'success',
          inactive: 'secondary',
        }
        return <Badge variant={statusColors[row.status]}>{row.status}</Badge>
      },
    },
    {
      header: 'Actions',
      cell: (row: Owner) => (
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
            <h1 className="text-3xl font-bold">Owners</h1>
            <p className="text-muted-foreground">Manage fleet owners and vehicles</p>
          </div>
          <Button onClick={handleAdd}>
            <Plus className="mr-2 h-4 w-4" />
            Add Owner
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search owners..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <DataTable data={filteredOwners} columns={columns} />
          </CardContent>
        </Card>
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{editingOwner ? 'Edit Owner' : 'Create Owner'}</DialogTitle>
            <DialogDescription>
              {editingOwner ? 'Update owner information' : 'Fill in owner details'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-2">
            {/* Basic Information */}
            <div>
              <div className="mb-2 text-sm font-medium">Basic Information</div>
              <div className="grid grid-cols-3 gap-4 items-start">
                <div className="space-y-2 flex flex-col items-start">
                  <div className="h-14 w-14 rounded-full border bg-muted overflow-hidden cursor-pointer" onClick={() => document.getElementById('owner-avatar-input')?.click()}>
                    {formData.avatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={formData.avatar} alt="avatar" className="h-full w-full object-cover" />
                    ) : null}
                  </div>
                  <input id="owner-avatar-input" type="file" accept="image/png,image/jpeg" className="hidden" onChange={(e) => {
                    const file = e.target.files?.[0] || null
                    setAvatarFile(file)
                    if (file) setFormData({ ...formData, avatar: URL.createObjectURL(file) })
                  }} />
                </div>
                <div className="space-y-2">
                  <Label>Salutation</Label>
                  <Select value={formData.salutation} onValueChange={(v) => setFormData({ ...formData, salutation: v })}>
                    <SelectTrigger><SelectValue placeholder="Select Salutation" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Mr">Mr</SelectItem>
                      <SelectItem value="Ms">Ms</SelectItem>
                      <SelectItem value="Mrs">Mrs</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>First Name</Label>
                  <Input value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Last Name</Label>
                  <Input value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label>Email</Label>
                  <Input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                </div>
              </div>
            </div>

            {/* Address */}
            <div>
              <div className="mb-2 text-sm font-medium">Address</div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Attention</Label>
                  <Input value={formData.attention} onChange={(e) => setFormData({ ...formData, attention: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Address Line 1</Label>
                  <Input value={formData.address1} onChange={(e) => setFormData({ ...formData, address1: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Address Line 2</Label>
                  <Input value={formData.address2} onChange={(e) => setFormData({ ...formData, address2: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>City</Label>
                  <Input value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>State</Label>
                  <Input value={formData.state} onChange={(e) => setFormData({ ...formData, state: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>ZIP</Label>
                  <Input value={formData.zip} onChange={(e) => setFormData({ ...formData, zip: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Country</Label>
                  <Select value={formData.country} onValueChange={(v) => setFormData({ ...formData, country: v })}>
                    <SelectTrigger><SelectValue placeholder="Select an Option" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="HK">Hong Kong</SelectItem>
                      <SelectItem value="CN">China</SelectItem>
                      <SelectItem value="US">United States</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* ID Card */}
            <div>
              <div className="mb-2 text-sm font-medium">ID Card</div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>ID Card Number</Label>
                  <Input value={formData.idCardNumber} onChange={(e) => setFormData({ ...formData, idCardNumber: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Date of Birth</Label>
                  <Input type="date" value={formData.dateOfBirth} onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })} />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label>ID Card Documents</Label>
                  <label htmlFor="owner-id-docs" className="block cursor-pointer rounded-md border p-3 text-center text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground">Upload Images</label>
                  <input id="owner-id-docs" type="file" multiple accept="image/png,image/jpeg,application/pdf" className="hidden" onChange={(e) => setIdDocs(Array.from(e.target.files || []))} />
                  {idDocs.length > 0 && (<ul className="list-disc pl-5 text-sm">{idDocs.map((f,i)=>(<li key={i}>{f.name}</li>))}</ul>)}
                </div>
              </div>
            </div>

            {/* Owner Type & Status */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Type</Label>
                <Select value={formData.type} onValueChange={(v) => setFormData({ ...formData, type: v as any })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="company">Company</SelectItem>
                    <SelectItem value="individual">Individual</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={formData.status} onValueChange={(v) => setFormData({ ...formData, status: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {formData.type === 'company' && (
              <div className="space-y-2">
                <Label>Business License</Label>
                <Input value={formData.businessLicense} onChange={(e) => setFormData({ ...formData, businessLicense: e.target.value })} />
              </div>
            )}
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

