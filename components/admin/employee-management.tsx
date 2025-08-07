'use client'

import { useState } from 'react'
import { Plus, Search, Filter, MoreHorizontal, UserX, UserCheck, Edit, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { EmployeeEnrollmentForm } from './employee-enrollment-form'
import { EmployeeExitForm } from './employee-exit-form'

const employees = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@company.com',
    phone: '+91 9876543210',
    department: 'Engineering',
    designation: 'Senior Developer',
    employeeId: 'EMP001',
    status: 'active',
    joinDate: '2023-01-15',
    shift: 'Morning',
    location: 'Mumbai Office',
    avatar: '/placeholder.svg?height=40&width=40'
  },
  {
    id: '2',
    name: 'Priya Sharma',
    email: 'priya.sharma@company.com',
    phone: '+91 9876543211',
    department: 'Marketing',
    designation: 'Marketing Manager',
    employeeId: 'EMP002',
    status: 'active',
    joinDate: '2023-02-20',
    shift: 'Morning',
    location: 'Delhi Office',
    avatar: '/placeholder.svg?height=40&width=40'
  },
  {
    id: '3',
    name: 'Amit Patel',
    email: 'amit.patel@company.com',
    phone: '+91 9876543212',
    department: 'Sales',
    designation: 'Sales Executive',
    employeeId: 'EMP003',
    status: 'blacklisted',
    joinDate: '2023-03-10',
    shift: 'Evening',
    location: 'Ahmedabad Office',
    avatar: '/placeholder.svg?height=40&width=40'
  },
  {
    id: '4',
    name: 'Sneha Reddy',
    email: 'sneha.reddy@company.com',
    phone: '+91 9876543213',
    department: 'HR',
    designation: 'HR Specialist',
    employeeId: 'EMP004',
    status: 'inactive',
    joinDate: '2023-04-05',
    shift: 'Morning',
    location: 'Hyderabad Office',
    avatar: '/placeholder.svg?height=40&width=40'
  },
  {
    id: '5',
    name: 'Vikram Singh',
    email: 'vikram.singh@company.com',
    phone: '+91 9876543214',
    department: 'Engineering',
    designation: 'Team Lead',
    employeeId: 'EMP005',
    status: 'active',
    joinDate: '2023-05-12',
    shift: 'Night',
    location: 'Bangalore Office',
    avatar: '/placeholder.svg?height=40&width=40'
  }
]

export function EmployeeManagement() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false)
  const [isExitOpen, setIsExitOpen] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>
      case 'inactive':
        return <Badge variant="secondary">Inactive</Badge>
      case 'blacklisted':
        return <Badge variant="destructive">Blacklisted</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const handleBlacklist = (employee: any) => {
    console.log('Blacklisting employee:', employee.id)
    // In real app, this would call an API
  }

  const handleActivate = (employee: any) => {
    console.log('Activating employee:', employee.id)
    // In real app, this would call an API
  }

  const handleExit = (employee: any) => {
    setSelectedEmployee(employee)
    setIsExitOpen(true)
  }

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || employee.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Employee Management</h1>
          <p className="text-gray-600">Manage employee enrollment, status, and information</p>
        </div>
        <Dialog open={isEnrollmentOpen} onOpenChange={setIsEnrollmentOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Enroll Employee
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Employee Enrollment</DialogTitle>
              <DialogDescription>
                Add a new employee to the system
              </DialogDescription>
            </DialogHeader>
            <EmployeeEnrollmentForm onClose={() => setIsEnrollmentOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Employee Directory</CardTitle>
              <CardDescription>
                Manage all employees in your organization
              </CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search employees..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => setStatusFilter('all')}>
                    All Status
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setStatusFilter('active')}>
                    Active Only
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setStatusFilter('inactive')}>
                    Inactive Only
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setStatusFilter('blacklisted')}>
                    Blacklisted Only
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Employee ID</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Designation</TableHead>
                <TableHead>Shift</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEmployees.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={employee.avatar || "/placeholder.svg"} alt={employee.name} />
                        <AvatarFallback>
                          {employee.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{employee.name}</div>
                        <div className="text-sm text-gray-500">{employee.email}</div>
                        <div className="text-xs text-gray-400">{employee.phone}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono">{employee.employeeId}</TableCell>
                  <TableCell>{employee.department}</TableCell>
                  <TableCell>{employee.designation}</TableCell>
                  <TableCell>{employee.shift}</TableCell>
                  <TableCell>{employee.location}</TableCell>
                  <TableCell>{getStatusBadge(employee.status)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit Details
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {employee.status === 'active' && (
                          <DropdownMenuItem onClick={() => handleBlacklist(employee)}>
                            <UserX className="mr-2 h-4 w-4" />
                            Blacklist
                          </DropdownMenuItem>
                        )}
                        {employee.status === 'blacklisted' && (
                          <DropdownMenuItem onClick={() => handleActivate(employee)}>
                            <UserCheck className="mr-2 h-4 w-4" />
                            Activate
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem onClick={() => handleExit(employee)}>
                          <Trash2 className="mr-2 h-4 w-4" />
                          Process Exit
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isExitOpen} onOpenChange={setIsExitOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Employee Exit Process</DialogTitle>
            <DialogDescription>
              Process exit for {selectedEmployee?.name}
            </DialogDescription>
          </DialogHeader>
          <EmployeeExitForm 
            employee={selectedEmployee} 
            onClose={() => setIsExitOpen(false)} 
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
