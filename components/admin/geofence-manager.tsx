'use client'

import { useState } from 'react'
import { MapPin, Plus, Edit, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'

const geofences = [
  {
    id: '1',
    name: 'Main Office',
    address: '123 Business St, City',
    radius: 100,
    active: true,
    employees: 85
  },
  {
    id: '2',
    name: 'Branch Office',
    address: '456 Commerce Ave, City',
    radius: 150,
    active: true,
    employees: 25
  },
  {
    id: '3',
    name: 'Client Site A',
    address: '789 Industrial Blvd, City',
    radius: 200,
    active: false,
    employees: 12
  }
]

export function GeofenceManager() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newGeofence, setNewGeofence] = useState({
    name: '',
    address: '',
    radius: 100
  })

  const handleAddGeofence = () => {
    // In real app, this would call an API
    console.log('Adding geofence:', newGeofence)
    setNewGeofence({ name: '', address: '', radius: 100 })
    setIsDialogOpen(false)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Geofence Management</CardTitle>
            <CardDescription>
              Manage work location boundaries
            </CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Location
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Geofence</DialogTitle>
                <DialogDescription>
                  Create a new work location with GPS boundaries
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Location Name</Label>
                  <Input
                    id="name"
                    value={newGeofence.name}
                    onChange={(e) => setNewGeofence({ ...newGeofence, name: e.target.value })}
                    placeholder="e.g., Main Office"
                  />
                </div>
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={newGeofence.address}
                    onChange={(e) => setNewGeofence({ ...newGeofence, address: e.target.value })}
                    placeholder="e.g., 123 Business St, City"
                  />
                </div>
                <div>
                  <Label htmlFor="radius">Radius (meters)</Label>
                  <Input
                    id="radius"
                    type="number"
                    value={newGeofence.radius}
                    onChange={(e) => setNewGeofence({ ...newGeofence, radius: parseInt(e.target.value) })}
                    placeholder="100"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddGeofence}>
                  Add Location
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {geofences.map((geofence) => (
            <div key={geofence.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{geofence.name}</span>
                    <Badge variant={geofence.active ? 'default' : 'secondary'}>
                      {geofence.active ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">{geofence.address}</p>
                  <p className="text-xs text-gray-500">
                    {geofence.radius}m radius • {geofence.employees} employees
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
