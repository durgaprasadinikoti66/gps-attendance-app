'use client'

import { useState } from 'react'
import { Download, Filter, Calendar, MapPin, Users, Clock } from 'lucide-react'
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
import { Progress } from '@/components/ui/progress'

const locationReports = [
  {
    location: 'Mumbai Office',
    totalEmployees: 85,
    presentToday: 82,
    attendanceRate: 96.5,
    avgCheckInTime: '09:05',
    lateArrivals: 3,
    earlyDepartures: 1,
    avgWorkingHours: 8.2
  },
  {
    location: 'Delhi Office',
    totalEmployees: 65,
    presentToday: 60,
    attendanceRate: 92.3,
    avgCheckInTime: '09:12',
    lateArrivals: 5,
    earlyDepartures: 2,
    avgWorkingHours: 8.1
  },
  {
    location: 'Bangalore Office',
    totalEmployees: 95,
    presentToday: 90,
    attendanceRate: 94.7,
    avgCheckInTime: '09:08',
    lateArrivals: 4,
    earlyDepartures: 1,
    avgWorkingHours: 8.3
  },
  {
    location: 'Hyderabad Office',
    totalEmployees: 45,
    presentToday: 43,
    attendanceRate: 95.6,
    avgCheckInTime: '09:03',
    lateArrivals: 2,
    earlyDepartures: 0,
    avgWorkingHours: 8.4
  },
  {
    location: 'Chennai Office',
    totalEmployees: 55,
    presentToday: 50,
    attendanceRate: 90.9,
    avgCheckInTime: '09:15',
    lateArrivals: 6,
    earlyDepartures: 3,
    avgWorkingHours: 7.9
  }
]

const departmentReports = [
  {
    department: 'Engineering',
    employees: 120,
    present: 115,
    rate: 95.8,
    avgHours: 8.5
  },
  {
    department: 'Marketing',
    employees: 45,
    present: 42,
    rate: 93.3,
    avgHours: 8.2
  },
  {
    department: 'Sales',
    employees: 80,
    present: 75,
    rate: 93.8,
    avgHours: 8.1
  },
  {
    department: 'HR',
    employees: 25,
    present: 24,
    rate: 96.0,
    avgHours: 8.0
  },
  {
    department: 'Finance',
    employees: 35,
    present: 33,
    rate: 94.3,
    avgHours: 8.3
  }
]

export function ReportsManagement() {
  const [reportType, setReportType] = useState('location')
  const [dateRange, setDateRange] = useState('today')
  const [selectedLocation, setSelectedLocation] = useState('all')
  const [selectedDepartment, setSelectedDepartment] = useState('all')

  const handleExportReport = () => {
    // In real app, this would generate and download the report
    console.log('Exporting report...')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600">Comprehensive attendance reports and insights</p>
        </div>
        <Button onClick={handleExportReport}>
          <Download className="h-4 w-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Report Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Report Filters
          </CardTitle>
          <CardDescription>
            Configure your report parameters
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="reportType">Report Type</Label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="location">Location-wise</SelectItem>
                  <SelectItem value="department">Department-wise</SelectItem>
                  <SelectItem value="employee">Employee-wise</SelectItem>
                  <SelectItem value="shift">Shift-wise</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="dateRange">Date Range</Label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="yesterday">Yesterday</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="quarter">This Quarter</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="location">Location</Label>
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="mumbai">Mumbai Office</SelectItem>
                  <SelectItem value="delhi">Delhi Office</SelectItem>
                  <SelectItem value="bangalore">Bangalore Office</SelectItem>
                  <SelectItem value="hyderabad">Hyderabad Office</SelectItem>
                  <SelectItem value="chennai">Chennai Office</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="department">Department</Label>
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="engineering">Engineering</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="sales">Sales</SelectItem>
                  <SelectItem value="hr">HR</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Locations</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">Active offices</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">345</div>
            <p className="text-xs text-muted-foreground">Across all locations</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Present Today</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">325</div>
            <p className="text-xs text-muted-foreground">94.2% attendance</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Working Hours</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8.2h</div>
            <p className="text-xs text-muted-foreground">Per employee today</p>
          </CardContent>
        </Card>
      </div>

      {/* Location-wise Report */}
      {reportType === 'location' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Location-wise Attendance Report
            </CardTitle>
            <CardDescription>
              Detailed attendance statistics for each office location
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Location</TableHead>
                  <TableHead>Total Employees</TableHead>
                  <TableHead>Present Today</TableHead>
                  <TableHead>Attendance Rate</TableHead>
                  <TableHead>Avg Check-in</TableHead>
                  <TableHead>Late Arrivals</TableHead>
                  <TableHead>Early Departures</TableHead>
                  <TableHead>Avg Working Hours</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {locationReports.map((report, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{report.location}</TableCell>
                    <TableCell>{report.totalEmployees}</TableCell>
                    <TableCell>{report.presentToday}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={report.attendanceRate} className="w-16 h-2" />
                        <span className="text-sm">{report.attendanceRate}%</span>
                      </div>
                    </TableCell>
                    <TableCell>{report.avgCheckInTime}</TableCell>
                    <TableCell>
                      <Badge variant={report.lateArrivals > 5 ? 'destructive' : 'secondary'}>
                        {report.lateArrivals}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={report.earlyDepartures > 2 ? 'destructive' : 'secondary'}>
                        {report.earlyDepartures}
                      </Badge>
                    </TableCell>
                    <TableCell>{report.avgWorkingHours}h</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Department-wise Report */}
      {reportType === 'department' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Department-wise Attendance Report
            </CardTitle>
            <CardDescription>
              Attendance statistics organized by department
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Department</TableHead>
                  <TableHead>Total Employees</TableHead>
                  <TableHead>Present Today</TableHead>
                  <TableHead>Attendance Rate</TableHead>
                  <TableHead>Avg Working Hours</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {departmentReports.map((report, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{report.department}</TableCell>
                    <TableCell>{report.employees}</TableCell>
                    <TableCell>{report.present}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={report.rate} className="w-16 h-2" />
                        <span className="text-sm">{report.rate}%</span>
                      </div>
                    </TableCell>
                    <TableCell>{report.avgHours}h</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
