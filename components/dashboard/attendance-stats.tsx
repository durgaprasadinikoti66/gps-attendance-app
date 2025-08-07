import { Calendar, Clock, TrendingUp, Users } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const stats = [
  {
    title: 'This Month',
    value: '22/23',
    description: 'Days attended',
    icon: Calendar,
    trend: '+2.5%'
  },
  {
    title: 'Average Hours',
    value: '8.2h',
    description: 'Daily work time',
    icon: Clock,
    trend: '+0.3h'
  },
  {
    title: 'Punctuality',
    value: '95%',
    description: 'On-time arrivals',
    icon: TrendingUp,
    trend: '+5%'
  },
  {
    title: 'Team Size',
    value: '150',
    description: 'Total employees',
    icon: Users,
    trend: '+10'
  }
]

export function AttendanceStats() {
  return (
    <Card>
      <CardHeader className="pb-3 sm:pb-6">
        <CardTitle className="text-lg sm:text-xl">Your Statistics</CardTitle>
        <CardDescription className="text-sm">
          Performance overview for this month
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 sm:space-y-4">
          {stats.map((stat, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="p-1.5 sm:p-2 bg-blue-100 rounded-lg">
                  <stat.icon className="h-3 w-3 sm:h-4 sm:w-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">{stat.title}</p>
                  <p className="text-xs text-gray-600">{stat.description}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-base sm:text-lg font-bold">{stat.value}</p>
                <p className="text-xs text-green-600">{stat.trend}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
