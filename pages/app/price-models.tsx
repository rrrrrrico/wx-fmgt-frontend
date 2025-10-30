import { useEffect, useState } from 'react'
import { AppLayout } from '@/containers/layout/AppLayout'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { DataTable } from '@/components/table/DataTable'
import { mockPriceModels } from '@/apis/mock-data'
import { Plus, Search, Edit, Trash, DollarSign } from 'lucide-react'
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

interface PriceModel {
  id: string
  name: string
  price: number
  description: string
  type: string
  isDefault: boolean
  status: string
  createdAt: string
}

export default function PriceModelsPage() {
  const [models, setModels] = useState<PriceModel[]>([])
  const [filteredModels, setFilteredModels] = useState<PriceModel[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingModel, setEditingModel] = useState<PriceModel | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    price: 0,
    description: '',
    type: 'monthly',
    isDefault: false,
    status: 'active',
  })

  useEffect(() => {
    loadModels()
  }, [])

  useEffect(() => {
    const filtered = models.filter(model =>
      model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      model.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
    setFilteredModels(filtered)
  }, [searchQuery, models])

  const loadModels = async () => {
    await new Promise(resolve => setTimeout(resolve, 500))
    setModels(mockPriceModels)
    setFilteredModels(mockPriceModels)
  }

  const handleAdd = () => {
    setEditingModel(null)
    setFormData({
      name: '',
      price: 0,
      description: '',
      type: 'monthly',
      isDefault: false,
      status: 'active',
    })
    setIsDialogOpen(true)
  }

  const handleEdit = (model: PriceModel) => {
    setEditingModel(model)
    setFormData({
      name: model.name,
      price: model.price,
      description: model.description,
      type: model.type,
      isDefault: model.isDefault,
      status: model.status,
    })
    setIsDialogOpen(true)
  }

  const handleSave = async () => {
    Alert.success('Success', editingModel ? 'Price model updated successfully' : 'Price model added successfully')
    setIsDialogOpen(false)
    loadModels()
  }

  const handleDelete = async (model: PriceModel) => {
    if (confirm(`Delete price model "${model.name}"?`)) {
      Alert.success('Success', 'Price model deleted successfully')
      loadModels()
    }
  }

  const columns = [
    { header: 'Name', accessor: 'name' as keyof PriceModel },
    {
      header: 'Morning Shift Price',
      accessor: (row: PriceModel) => formatCurrency(Math.round(row.price * 0.25 * 100) / 100),
    },
    {
      header: 'Night Shift Price',
      accessor: (row: PriceModel) => formatCurrency(Math.round(row.price * 0.29 * 100) / 100),
    },
    {
      header: 'Full Day Price',
      accessor: (row: PriceModel) => formatCurrency(Math.round(row.price * 0.5 * 100) / 100),
    },
    {
      header: 'Default',
      cell: (row: PriceModel) => (
        <Badge variant={row.isDefault ? 'success' : 'destructive'}>
          {row.isDefault ? 'Yes' : 'No'}
        </Badge>
      ),
    },
  ]

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Price Model</h1>
          </div>
          <Button onClick={handleAdd}>
            <Plus className="mr-2 h-4 w-4" />
            Add Price Model
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search price models..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <DataTable data={filteredModels} columns={columns} />
          </CardContent>
        </Card>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingModel ? 'Edit Price Model' : 'Add New Price Model'}</DialogTitle>
            <DialogDescription>Configure pricing for vehicle rentals</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Model Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Standard, Premium"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">Price ($) *</Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <select
                  id="type"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="monthly">Monthly</option>
                  <option value="daily">Daily</option>
                  <option value="hourly">Hourly</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Price model description"
              />
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="isDefault"
                checked={formData.isDefault}
                onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                className="rounded border-gray-300"
              />
              <Label htmlFor="isDefault">Set as default price model</Label>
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


