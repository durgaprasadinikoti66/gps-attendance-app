'use client'

import { useState } from 'react'
import { Plus, Edit, Trash2, Clock, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { ShiftForm } from './shift-form'

const shifts = [
  {
    id: '1',
    name: 'Morning Shift',
    startTime: '09:00',
    endTime: '18:00',
    breakDuration: 60,
    workingHours: 8,
    employees: 85,
    locations: ['Mumbai Office', 'Delhi Office'],
    status: 'active',
    description: 'Regular morning shift for office employees'
  },
  {
    id: '2',
    name: 'Evening Shift',
    startTime: '14:00',
    endTime: '23:00',
    breakDuration: 60,
    workingHours: 8,
    employees: 45,
    locations: ['Bangalore Office', 'Hyderabad Office'],
    status: 'active',
    description: 'Evening shift for customer support and operations'
  },
  {
    id: '3',
    name: 'Night Shift',
    startTime: '23:00',
    endTime: '08:00',
    breakDuration: 60,
    workingHours: 8,
    employees: 25,
    locations: ['Mumbai Office', 'Bangalore Office'],
    status: 'active',
    description: 'Night shift for international client support'
  },
  {
    id: '4',
    name: 'Flexible Shift',
    startTime: '10:00',
    endTime: '19:00',
    breakDuration: 60,
    workingHours: 8,
    employees: 30,
    locations: ['All Locations'],
    status: 'active',
    description: 'Flexible timing for senior employees'
  }
]

export function ShiftManagement() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedShift, setSelectedShift] = useState<any>(null)

  const handleEdit = (shift: any) => {
    setSelectedShift(shift)
    setIsDialogOpen(true)
  }

  const handleDelete = (shiftId: string) => {
    console.log('Deleting shift:', shiftId)
    // In real app, this would call an API
  }

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':')
    const hour = parseInt(hours)
    const ampm = hour >= 12 ? 'PM' : 'AM'
    const displayHour = hour % 12 || 12
    return `${displayHour}:${minutes} ${ampm}`
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Shift Management</h1>
          <p className="text-gray-600">Manage work shifts and schedules</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setSelectedShift(null)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Shift
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {selectedShift ? 'Edit Shift' : 'Add New Shift'}
              </DialogTitle>
              <DialogDescription>
                {selectedShift ? 'Update shift details' : 'Create a new work shift'}
              </DialogDescription>
            </DialogHeader>
            <ShiftForm 
              shift={selectedShift} 
              onClose={() => {
                setIsDialogOpen(false)
                setSelectedShift(null)
              }} 
            />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Shifts</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{shifts.length}</div>
            <p className="text-xs text-muted-foreground">Active shifts</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {shifts.reduce((sum, shift) => sum + shift.employees, 0)}
            </div>
            <p className="text-xs text-muted-foreground">Across all shifts</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Morning Shift</CardTitle>
            <Badge variant="default">Most Popular</Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85</div>
            <p className="text-xs text-muted-foreground">Employees assigned</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Working Hours</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8.0</div>
            <p className="text-xs text-muted-foreground">Hours per shift</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Shift Schedule</CardTitle>
          <CardDescription>
            Manage all work shifts and their configurations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Shift Name</TableHead>
                <TableHead>Timing</TableHead>
                <TableHead>Working Hours</TableHead>
                <TableHead>Break Duration</TableHead>
                <TableHead>Employees</TableHead>
                <TableHead>Locations</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shifts.map((shift) => (
                <TableRow key={shift.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{shift.name}</div>
                      <div className="text-sm text-gray-500">{shift.description}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {formatTime(shift.startTime)} - {formatTime(shift.endTime)}
                    </div>
                  </TableCell>
                  <TableCell>{shift.workingHours}h</TableCell>
                  <TableCell>{shift.breakDuration} min</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4 text-gray-400" />
                      {shift.employees}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {shift.locations.map((location, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {location}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={shift.status === 'active' ? 'default' : 'secondary'}>
                      {shift.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(shift)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(shift.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
