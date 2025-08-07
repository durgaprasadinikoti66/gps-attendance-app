import { Calendar, Clock, Plane, Heart, Home, Plus } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const leaveTypes = [
  {
    type: 'Annual Leave',
    icon: Plane,
    total: 21,
    used: 8,
    pending: 2,
    color: 'text-blue-600'
  },
  {
    type: 'Sick Leave',
    icon: Heart,
    total: 12,
    used: 3,
    pending: 0,
    color: 'text-red-600'
  },
  {
    type: 'Casual Leave',
    icon: Home,
    total: 7,
    used: 2,
    pending: 1,
    color: 'text-green-600'
  },
  {
    type: 'Comp Off',
    icon: Clock,
    total: 5,
    used: 1,
    pending: 0,
    color: 'text-purple-600'
  }
]

const upcomingLeaves = [
  {
    id: 1,
    type: 'Annual Leave',
    dates: 'Jan 25 - Jan 26',
    days: 2,
    status: 'approved',
    reason: 'Family function'
  },
  {
    id: 2,
    type: 'Sick Leave',
    dates: 'Feb 5',
    days: 1,
    status: 'pending',
    reason: 'Medical checkup'
  }
]

export function LeaveBalance() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
      case 'rejected':
        return <Badge variant="destructive">Rejected</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Leave Balance
          </CardTitle>
          <CardDescription>
            Your available leave balance for 2024
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {leaveTypes.map((leave, index) => {
            const available = leave.total - leave.used - leave.pending
            const usedPercentage = ((leave.used + leave.pending) / leave.total) * 100
            
            return (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <leave.icon className={`h-4 w-4 ${leave.color}`} />
                    <span className="font-medium text-sm">{leave.type}</span>
                  </div>
                  <span className="text-sm text-gray-600">
                    {available}/{leave.total} left
                  </span>
                </div>
                <Progress value={usedPercentage} className="h-2" />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Used: {leave.used}</span>
                  <span>Pending: {leave.pending}</span>
                  <span>Available: {available}</span>
                </div>
              </div>
            )
          })}
          
          <Button className="w-full mt-4">
            <Plus className="h-4 w-4 mr-2" />
            Apply for Leave
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming Leaves</CardTitle>
          <CardDescription>
            Your scheduled and pending leave requests
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {upcomingLeaves.map((leave) => (
              <div key={leave.id} className="p-3 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">{leave.type}</span>
                  {getStatusBadge(leave.status)}
                </div>
                <div className="text-sm text-gray-600">
                  <div>{leave.dates} ({leave.days} day{leave.days > 1 ? 's' : ''})</div>
                  <div className="text-xs mt-1">{leave.reason}</div>
                </div>
              </div>
            ))}
            
            {upcomingLeaves.length === 0 && (
              <div className="text-center text-gray-500 py-4">
                No upcoming leaves
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Leave Summary</CardTitle>
          <CardDescription>
            This year's leave statistics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">14</div>
              <div className="text-sm text-gray-600">Total Used</div>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">31</div>
              <div className="text-sm text-gray-600">Available</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
