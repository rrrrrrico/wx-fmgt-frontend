import { useEffect, useState } from 'react'
import { AppLayout } from '@/containers/layout/AppLayout'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { DataTable } from '@/components/table/DataTable'
import { mockVehicleGroups, mockVehicles } from '@/apis/mock-data'
import { Plus, Search, Edit, Trash, Users2 } from 'lucide-react'
import { Alert } from '@/lib/alert'
import { formatDate } from '@/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'

interface VehicleGroup {
  id: string
  name: string
  description: string
  vehicleCount: number
  status: string
  createdAt: string
}

export default function VehicleGroupsPage() {
  const [groups, setGroups] = useState<VehicleGroup[]>([])
  const [filteredGroups, setFilteredGroups] = useState<VehicleGroup[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingGroup, setEditingGroup] = useState<VehicleGroup | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: 'active',
  })

  useEffect(() => {
    loadGroups()
  }, [])

  useEffect(() => {
    const filtered = groups.filter(group =>
      group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
    setFilteredGroups(filtered)
  }, [searchQuery, groups])

  const loadGroups = async () => {
    await new Promise(resolve => setTimeout(resolve, 500))
    setGroups(mockVehicleGroups)
    setFilteredGroups(mockVehicleGroups)
  }

  const handleAdd = () => {
    setEditingGroup(null)
    setFormData({ name: '', description: '', status: 'active' })
    setIsDialogOpen(true)
  }

  const handleEdit = (group: VehicleGroup) => {
    setEditingGroup(group)
    setFormData({ name: group.name, description: group.description, status: group.status })
    setIsDialogOpen(true)
  }

  const handleSave = async () => {
    Alert.success('Success', editingGroup ? 'Group updated successfully' : 'Group added successfully')
    setIsDialogOpen(false)
    loadGroups()
  }

  const handleDelete = async (group: VehicleGroup) => {
    if (confirm(`Delete vehicle group "${group.name}"?`)) {
      Alert.success('Success', 'Group deleted successfully')
      loadGroups()
    }
  }

  const columns = [
    { header: 'Name', accessor: 'name' as keyof VehicleGroup },
    { header: 'Description', accessor: 'description' as keyof VehicleGroup },
    { header: 'Vehicles', accessor: (row: VehicleGroup) => row.vehicleCount },
    {
      header: 'Status',
      cell: (row: VehicleGroup) => (
        <Badge variant={row.status === 'active' ? 'success' : 'secondary'}>
          {row.status}
        </Badge>
      ),
    },
    {
      header: 'Actions',
      cell: (row: VehicleGroup) => (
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
            <h1 className="text-3xl font-bold">Vehicle Groups</h1>
            <p className="text-muted-foreground">Organize vehicles into logical groups</p>
          </div>
          <Button onClick={handleAdd}>
            <Plus className="mr-2 h-4 w-4" />
            Add Group
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search vehicle groups..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <DataTable data={filteredGroups} columns={columns} />
          </CardContent>
        </Card>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingGroup ? 'Edit Group' : 'Add New Group'}</DialogTitle>
            <DialogDescription>Manage vehicle group information</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Group Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Sedans, Vans"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Vehicle group description"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <select
                id="status"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  )
}


