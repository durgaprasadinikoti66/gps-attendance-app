'use client'

import { useState } from 'react'
import { MoreHorizontal, MapPin, Clock, CheckCircle, XCircle, Camera, Search, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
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

const employees = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@company.com',
    department: 'Engineering',
    status: 'present',
    checkIn: '09:00 AM',
    location: 'Mumbai Office',
    workingHours: '8.2h',
    selfieUrl: '/placeholder.svg?height=40&width=40'
  },
  {
    id: '2',
    name: 'Priya Sharma',
    email: 'priya.sharma@company.com',
    department: 'Marketing',
    status: 'present',
    checkIn: '08:45 AM',
    location: 'Delhi Office',
    workingHours: '8.5h',
    selfieUrl: '/placeholder.svg?height=40&width=40'
  },
  {
    id: '3',
    name: 'Amit Patel',
    email: 'amit.patel@company.com',
    department: 'Sales',
    status: 'late',
    checkIn: '09:30 AM',
    location: 'Ahmedabad Office',
    workingHours: '7.8h',
    selfieUrl: '/placeholder.svg?height=40&width=40'
  },
  {
    id: '4',
    name: 'Sneha Reddy',
    email: 'sneha.reddy@company.com',
    department: 'HR',
    status: 'absent',
    checkIn: '-',
    location: '-',
    workingHours: '0h',
    selfieUrl: null
  },
  {
    id: '5',
    name: 'Vikram Singh',
    email: 'vikram.singh@company.com',
    department: 'Engineering',
    status: 'present',
    checkIn: '08:55 AM',
    location: 'Bangalore Office',
    workingHours: '8.1h',
    selfieUrl: '/placeholder.svg?height=40&width=40'
  },
  {
    id: '6',
    name: 'Kavya Nair',
    email: 'kavya.nair@company.com',
    department: 'Finance',
    status: 'present',
    checkIn: '09:10 AM',
    location: 'Chennai Office',
    workingHours: '8.0h',
    selfieUrl: '/placeholder.svg?height=40&width=40'
  },
  {
    id: '7',
    name: 'Arjun Gupta',
    email: 'arjun.gupta@company.com',
    department: 'Operations',
    status: 'present',
    checkIn: '09:05 AM',
    location: 'Pune Office',
    workingHours: '8.3h',
    selfieUrl: '/placeholder.svg?height=40&width=40'
  }
]

export function EmployeeList() {
  const [searchTerm, setSearchTerm] = useState('')

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'present':
        return <Badge className="bg-green-100 text-green-800 text-xs">Present</Badge>
      case 'late':
        return <Badge variant="destructive" className="text-xs">Late</Badge>
      case 'absent':
        return <Badge variant="secondary" className="text-xs">Absent</Badge>
      default:
        return <Badge variant="outline" className="text-xs">Unknown</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'present':
        return <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-500" />
      case 'late':
        return <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-orange-500" />
      case 'absent':
        return <XCircle className="h-3 w-3 sm:h-4 sm:w-4 text-red-500" />
      default:
        return null
    }
  }

  const filteredEmployees = employees.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.department.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <Card>
      <CardHeader className="pb-3 sm:pb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <CardTitle className="text-lg sm:text-xl">Employee Attendance</CardTitle>
            <CardDescription className="text-sm">
              Real-time attendance status for all employees
            </CardDescription>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search employees..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full sm:w-64 h-9"
              />
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0 sm:p-6">
        {/* Mobile Card View */}
        <div className="block sm:hidden space-y-3 p-4">
          {filteredEmployees.map((employee) => (
            <div key={employee.id} className="border rounded-lg p-3 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-xs">
                      {employee.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium text-sm">{employee.name}</div>
                    <div className="text-xs text-gray-500">{employee.department}</div>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem>View details</DropdownMenuItem>
                    <DropdownMenuItem>Edit attendance</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Send notification</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1">
                  {getStatusIcon(employee.status)}
                  {getStatusBadge(employee.status)}
                </div>
                <span>{employee.checkIn}</span>
              </div>
              
              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {employee.location}
                </div>
                <span>{employee.workingHours}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">Selfie:</span>
                {employee.selfieUrl ? (
                  <img 
                    src={employee.selfieUrl || "/placeholder.svg"} 
                    alt="Attendance selfie" 
                    className="w-6 h-6 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center">
                    <Camera className="h-3 w-3 text-gray-400" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table View */}
        <div className="hidden sm:block overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs">Employee</TableHead>
                <TableHead className="text-xs">Department</TableHead>
                <TableHead className="text-xs">Status</TableHead>
                <TableHead className="text-xs">Check In</TableHead>
                <TableHead className="text-xs">Location</TableHead>
                <TableHead className="text-xs">Selfie</TableHead>
                <TableHead className="text-xs">Hours</TableHead>
                <TableHead className="text-right text-xs">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEmployees.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">
                          {employee.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-sm">{employee.name}</div>
                        <div className="text-xs text-gray-500">{employee.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{employee.department}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(employee.status)}
                      {getStatusBadge(employee.status)}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{employee.checkIn}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm">
                      <MapPin className="h-3 w-3 text-gray-400" />
                      {employee.location}
                    </div>
                  </TableCell>
                  <TableCell>
                    {employee.selfieUrl ? (
                      <img 
                        src={employee.selfieUrl || "/placeholder.svg"} 
                        alt="Attendance selfie" 
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                        <Camera className="h-4 w-4 text-gray-400" />
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="text-sm">{employee.workingHours}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>View details</DropdownMenuItem>
                        <DropdownMenuItem>Edit attendance</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Send notification</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
