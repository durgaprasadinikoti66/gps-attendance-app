'use client'

import { useState } from 'react'
import { Calendar, Send, Users, Clock, MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Checkbox } from '@/components/ui/checkbox'
import { useToast } from '@/hooks/use-toast'

const employees = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    employeeId: 'EMP001',
    department: 'Engineering',
    phone: '+91 9876543210',
    currentShift: 'Morning',
    location: 'Mumbai Office'
  },
  {
    id: '2',
    name: 'Priya Sharma',
    employeeId: 'EMP002',
    department: 'Marketing',
    phone: '+91 9876543211',
    currentShift: 'Morning',
    location: 'Delhi Office'
  },
  {
    id: '3',
    name: 'Amit Patel',
    employeeId: 'EMP003',
    department: 'Sales',
    phone: '+91 9876543212',
    currentShift: 'Evening',
    location: 'Ahmedabad Office'
  },
  {
    id: '4',
    name: 'Sneha Reddy',
    employeeId: 'EMP004',
    department: 'HR',
    phone: '+91 9876543213',
    currentShift: 'Morning',
    location: 'Hyderabad Office'
  },
  {
    id: '5',
    name: 'Vikram Singh',
    employeeId: 'EMP005',
    department: 'Engineering',
    phone: '+91 9876543214',
    currentShift: 'Night',
    location: 'Bangalore Office'
  },
  {
    id: '6',
    name: 'Kavya Nair',
    employeeId: 'EMP006',
    department: 'Finance',
    phone: '+91 9876543215',
    currentShift: 'Morning',
    location: 'Chennai Office'
  },
  {
    id: '7',
    name: 'Arjun Gupta',
    employeeId: 'EMP007',
    department: 'Operations',
    phone: '+91 9876543216',
    currentShift: 'Evening',
    location: 'Pune Office'
  },
  {
    id: '8',
    name: 'Deepika Iyer',
    employeeId: 'EMP008',
    department: 'Engineering',
    phone: '+91 9876543217',
    currentShift: 'Morning',
    location: 'Bangalore Office'
  },
  {
    id: '9',
    name: 'Rohit Agarwal',
    employeeId: 'EMP009',
    department: 'Sales',
    phone: '+91 9876543218',
    currentShift: 'Morning',
    location: 'Mumbai Office'
  },
  {
    id: '10',
    name: 'Anita Joshi',
    employeeId: 'EMP010',
    department: 'HR',
    phone: '+91 9876543219',
    currentShift: 'Morning',
    location: 'Delhi Office'
  }
]

const shifts = [
  { id: 'morning', name: 'Morning Shift', time: '9:00 AM - 6:00 PM' },
  { id: 'evening', name: 'Evening Shift', time: '2:00 PM - 11:00 PM' },
  { id: 'night', name: 'Night Shift', time: '11:00 PM - 8:00 AM' },
  { id: 'flexible', name: 'Flexible Shift', time: '10:00 AM - 7:00 PM' }
]

export function DailyShiftAssignment() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([])
  const [bulkShift, setBulkShift] = useState('')
  const [assignments, setAssignments] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleEmployeeSelect = (employeeId: string, checked: boolean) => {
    setSelectedEmployees(prev => 
      checked 
        ? [...prev, employeeId]
        : prev.filter(id => id !== employeeId)
    )
  }

  const handleSelectAll = (checked: boolean) => {
    setSelectedEmployees(checked ? employees.map(emp => emp.id) : [])
  }

  const handleShiftAssignment = (employeeId: string, shiftId: string) => {
    setAssignments(prev => ({ ...prev, [employeeId]: shiftId }))
  }

  const handleBulkAssignment = () => {
    if (!bulkShift || selectedEmployees.length === 0) {
      toast({
        title: 'Selection Required',
        description: 'Please select employees and a shift for bulk assignment.',
        variant: 'destructive'
      })
      return
    }

    const newAssignments = { ...assignments }
    selectedEmployees.forEach(employeeId => {
      newAssignments[employeeId] = bulkShift
    })
    setAssignments(newAssignments)
    
    toast({
      title: 'Bulk Assignment Complete',
      description: `Assigned ${selectedEmployees.length} employees to ${shifts.find(s => s.id === bulkShift)?.name}.`
    })
  }

  const sendShiftNotifications = async () => {
    setIsLoading(true)
    
    // Simulate SMS sending
    setTimeout(() => {
      const assignedEmployees = Object.keys(assignments).length
      toast({
        title: 'SMS Notifications Sent',
        description: `Shift assignments sent to ${assignedEmployees} employees via SMS.`,
      })
      setIsLoading(false)
    }, 2000)
  }

  const getShiftBadge = (shiftId: string) => {
    const shift = shifts.find(s => s.id === shiftId)
    if (!shift) return null

    const colors = {
      morning: 'bg-blue-100 text-blue-800',
      evening: 'bg-orange-100 text-orange-800',
      night: 'bg-purple-100 text-purple-800',
      flexible: 'bg-green-100 text-green-800'
    }

    return (
      <Badge className={colors[shiftId as keyof typeof colors]}>
        {shift.name}
      </Badge>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Daily Shift Assignment</h1>
          <p className="text-gray-600">Assign shifts to employees and send SMS notifications</p>
        </div>
        <Button 
          onClick={sendShiftNotifications} 
          disabled={isLoading || Object.keys(assignments).length === 0}
          className="bg-green-600 hover:bg-green-700"
        >
          <MessageSquare className="h-4 w-4 mr-2" />
          {isLoading ? 'Sending SMS...' : 'Send SMS Notifications'}
        </Button>
      </div>

      {/* Assignment Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Shift Assignment Controls
          </CardTitle>
          <CardDescription>
            Select date and assign shifts to employees
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div>
              <Label htmlFor="date">Assignment Date</Label>
              <Input
                id="date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="bulkShift">Bulk Shift Assignment</Label>
              <Select value={bulkShift} onValueChange={setBulkShift}>
                <SelectTrigger>
                  <SelectValue placeholder="Select shift" />
                </SelectTrigger>
                <SelectContent>
                  {shifts.map(shift => (
                    <SelectItem key={shift.id} value={shift.id}>
                      {shift.name} ({shift.time})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button onClick={handleBulkAssignment} className="w-full">
                Assign to Selected
              </Button>
            </div>
            <div className="flex items-end">
              <div className="text-sm text-gray-600">
                <div>Selected: {selectedEmployees.length}</div>
                <div>Assigned: {Object.keys(assignments).length}</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Employee Assignment Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Employee Shift Assignments for {new Date(selectedDate).toLocaleDateString('en-IN')}
          </CardTitle>
          <CardDescription>
            Individual shift assignments for each employee
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={selectedEmployees.length === employees.length}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                <TableHead>Employee</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Current Shift</TableHead>
                <TableHead>Assigned Shift</TableHead>
                <TableHead>Phone</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employees.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell>
                    <Checkbox
                      checked={selectedEmployees.includes(employee.id)}
                      onCheckedChange={(checked) => handleEmployeeSelect(employee.id, checked as boolean)}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>
                          {employee.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{employee.name}</div>
                        <div className="text-sm text-gray-500">{employee.employeeId}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{employee.department}</TableCell>
                  <TableCell>{employee.location}</TableCell>
                  <TableCell>
                    {getShiftBadge(employee.currentShift.toLowerCase().replace(' ', ''))}
                  </TableCell>
                  <TableCell>
                    <Select
                      value={assignments[employee.id] || ''}
                      onValueChange={(value) => handleShiftAssignment(employee.id, value)}
                    >
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="Select shift" />
                      </SelectTrigger>
                      <SelectContent>
                        {shifts.map(shift => (
                          <SelectItem key={shift.id} value={shift.id}>
                            <div>
                              <div className="font-medium">{shift.name}</div>
                              <div className="text-xs text-gray-500">{shift.time}</div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="font-mono text-sm">{employee.phone}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* SMS Preview */}
      {Object.keys(assignments).length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              SMS Notification Preview
            </CardTitle>
            <CardDescription>
              Preview of SMS that will be sent to employees
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm font-medium mb-2">Sample SMS:</div>
              <div className="text-sm text-gray-700 bg-white p-3 rounded border">
                "Dear Rajesh Kumar, Your shift for {new Date(selectedDate).toLocaleDateString('en-IN')} has been assigned: Morning Shift (9:00 AM - 6:00 PM). Please report on time. - HR Team"
              </div>
              <div className="text-xs text-gray-500 mt-2">
                * Personalized messages will be sent to {Object.keys(assignments).length} employees
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
