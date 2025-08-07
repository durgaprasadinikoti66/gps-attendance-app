import { CheckCircle, XCircle, Clock } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

// User-specific activities - only for the logged-in user
const userActivities = [
  {
    id: 1,
    type: 'check-in',
    time: '09:00 AM',
    date: 'Today',
    location: 'Mumbai Office',
    status: 'success'
  },
  {
    id: 2,
    type: 'check-out',
    time: '06:15 PM',
    date: 'Yesterday',
    location: 'Mumbai Office',
    status: 'success'
  },
  {
    id: 3,
    type: 'check-in',
    time: '09:30 AM',
    date: 'Yesterday',
    location: 'Mumbai Office',
    status: 'late'
  },
  {
    id: 4,
    type: 'check-out',
    time: '05:45 PM',
    date: 'Dec 6',
    location: 'Mumbai Office',
    status: 'success'
  },
  {
    id: 5,
    type: 'check-in',
    time: '08:55 AM',
    date: 'Dec 6',
    location: 'Mumbai Office',
    status: 'success'
  },
  {
    id: 6,
    type: 'check-out',
    time: '06:10 PM',
    date: 'Dec 5',
    location: 'Mumbai Office',
    status: 'success'
  }
]

export function RecentActivity() {
  const getIcon = (type: string, status: string) => {
    if (status === 'late') return <Clock className="h-4 w-4 text-orange-500" />
    if (type === 'check-in') return <CheckCircle className="h-4 w-4 text-green-500" />
    return <XCircle className="h-4 w-4 text-red-500" />
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'success':
        return <Badge variant="default" className="bg-green-100 text-green-800">On Time</Badge>
      case 'late':
        return <Badge variant="destructive">Late</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Recent Activity</CardTitle>
        <CardDescription>
          Your latest attendance records
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {userActivities.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                {getIcon(activity.type, activity.status)}
                <div>
                  <p className="font-medium capitalize">
                    {activity.type.replace('-', ' ')}
                  </p>
                  <p className="text-sm text-gray-600">
                    {activity.date} at {activity.time}
                  </p>
                  <p className="text-xs text-gray-500">{activity.location}</p>
                </div>
              </div>
              {getStatusBadge(activity.status)}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
