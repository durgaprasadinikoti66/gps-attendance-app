'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, CalendarIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

const attendanceData = {
  '2024-01-01': { status: 'holiday', type: 'New Year' },
  '2024-01-02': { status: 'present', checkIn: '09:00', checkOut: '18:00' },
  '2024-01-03': { status: 'present', checkIn: '09:05', checkOut: '18:10' },
  '2024-01-04': { status: 'late', checkIn: '09:30', checkOut: '18:30' },
  '2024-01-05': { status: 'present', checkIn: '08:55', checkOut: '18:05' },
  '2024-01-06': { status: 'weekend' },
  '2024-01-07': { status: 'weekend' },
  '2024-01-08': { status: 'present', checkIn: '09:00', checkOut: '18:00' },
  '2024-01-09': { status: 'absent' },
  '2024-01-10': { status: 'leave', type: 'Sick Leave' },
  '2024-01-11': { status: 'present', checkIn: '09:10', checkOut: '18:15' },
  '2024-01-12': { status: 'present', checkIn: '09:00', checkOut: '18:00' },
  '2024-01-13': { status: 'weekend' },
  '2024-01-14': { status: 'weekend' },
  '2024-01-15': { status: 'present', checkIn: '08:58', checkOut: '18:02' },
  '2024-01-16': { status: 'present', checkIn: '09:00', checkOut: '18:00' },
  '2024-01-17': { status: 'present', checkIn: '09:05', checkOut: '18:10' },
  '2024-01-18': { status: 'present', checkIn: '09:00', checkOut: '18:00' },
  '2024-01-19': { status: 'present', checkIn: '09:00', checkOut: '18:00' },
  '2024-01-20': { status: 'weekend' },
  '2024-01-21': { status: 'weekend' },
  '2024-01-22': { status: 'present', checkIn: '09:00', checkOut: '18:00' },
  '2024-01-23': { status: 'present', checkIn: '09:00', checkOut: '18:00' },
  '2024-01-24': { status: 'present', checkIn: '09:00', checkOut: '18:00' },
  '2024-01-25': { status: 'present', checkIn: '09:00', checkOut: '18:00' },
  '2024-01-26': { status: 'holiday', type: 'Republic Day' },
  '2024-01-27': { status: 'weekend' },
  '2024-01-28': { status: 'weekend' },
  '2024-01-29': { status: 'present', checkIn: '09:00', checkOut: '18:00' },
  '2024-01-30': { status: 'present', checkIn: '09:00', checkOut: '18:00' },
  '2024-01-31': { status: 'present', checkIn: '09:00', checkOut: '18:00' }
}

export function AttendanceCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 0, 1)) // January 2024
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const formatDate = (year: number, month: number, day: number) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'late':
        return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'absent':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'leave':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'holiday':
        return 'bg-purple-100 text-purple-800 border-purple-200'
      case 'weekend':
        return 'bg-gray-100 text-gray-600 border-gray-200'
      default:
        return 'bg-gray-50 text-gray-400 border-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'present':
        return '✓'
      case 'late':
        return '⏰'
      case 'absent':
        return '✗'
      case 'leave':
        return '🏖️'
      case 'holiday':
        return '🎉'
      case 'weekend':
        return '📅'
      default:
        return ''
    }
  }

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev)
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1)
      } else {
        newDate.setMonth(prev.getMonth() + 1)
      }
      return newDate
    })
  }

  const daysInMonth = getDaysInMonth(currentDate)
  const firstDay = getFirstDayOfMonth(currentDate)
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const calendarDays = []
  
  // Empty cells for days before the first day of the month
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null)
  }
  
  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day)
  }

  const selectedDateData = selectedDate ? attendanceData[selectedDate] : null

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
              <CalendarIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              Attendance Calendar
            </CardTitle>
            <CardDescription className="text-sm">
              Your monthly attendance overview
            </CardDescription>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <Button variant="outline" size="sm" onClick={() => navigateMonth('prev')} className="h-8 w-8 p-0 sm:h-9 sm:w-9">
              <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
            </Button>
            <span className="font-medium min-w-[100px] sm:min-w-[120px] text-center text-sm sm:text-base">
              {months[month]} {year}
            </span>
            <Button variant="outline" size="sm" onClick={() => navigateMonth('next')} className="h-8 w-8 p-0 sm:h-9 sm:w-9">
              <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-0.5 sm:gap-1">
            {/* Day headers */}
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="p-1 sm:p-2 text-center text-xs sm:text-sm font-medium text-gray-500">
                {day}
              </div>
            ))}
            
            {/* Calendar days */}
            {calendarDays.map((day, index) => {
              if (!day) {
                return <div key={index} className="p-1 sm:p-2"></div>
              }
              
              const dateStr = formatDate(year, month, day)
              const dayData = attendanceData[dateStr]
              const isSelected = selectedDate === dateStr
              
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDate(dateStr)}
                  className={`
                    p-1 sm:p-2 text-xs sm:text-sm border rounded-lg transition-all hover:shadow-sm
                    ${dayData ? getStatusColor(dayData.status) : 'bg-gray-50 text-gray-400 border-gray-200'}
                    ${isSelected ? 'ring-2 ring-blue-500' : ''}
                  `}
                >
                  <div className="flex flex-col items-center">
                    <span className="font-medium">{day}</span>
                    {dayData && (
                      <span className="text-xs">{getStatusIcon(dayData.status)}</span>
                    )}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-2 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-green-100 border border-green-200 rounded"></div>
              <span>Present</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-orange-100 border border-orange-200 rounded"></div>
              <span>Late</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-red-100 border border-red-200 rounded"></div>
              <span>Absent</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-blue-100 border border-blue-200 rounded"></div>
              <span>Leave</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-purple-100 border border-purple-200 rounded"></div>
              <span>Holiday</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-gray-100 border border-gray-200 rounded"></div>
              <span>Weekend</span>
            </div>
          </div>

          {/* Selected Date Details */}
          {selectedDateData && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium mb-2">
                {new Date(selectedDate!).toLocaleDateString('en-IN', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </h4>
              <div className="space-y-1 text-sm">
                <div className="flex items-center gap-2">
                  <span>Status:</span>
                  <Badge variant="outline" className={getStatusColor(selectedDateData.status)}>
                    {selectedDateData.status.charAt(0).toUpperCase() + selectedDateData.status.slice(1)}
                  </Badge>
                </div>
                {selectedDateData.checkIn && (
                  <div>Check In: {selectedDateData.checkIn}</div>
                )}
                {selectedDateData.checkOut && (
                  <div>Check Out: {selectedDateData.checkOut}</div>
                )}
                {selectedDateData.type && (
                  <div>Type: {selectedDateData.type}</div>
                )}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
