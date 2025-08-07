import { Users, CheckCircle, Clock, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const stats = [
  {
    title: 'Total Employees',
    value: '345',
    description: 'Active employees across India',
    icon: Users,
    trend: '+25 this month',
    color: 'text-blue-600'
  },
  {
    title: 'Present Today',
    value: '325',
    description: '94.2% attendance rate',
    icon: CheckCircle,
    trend: '+2% from yesterday',
    color: 'text-green-600'
  },
  {
    title: 'Late Arrivals',
    value: '12',
    description: 'Today across all offices',
    icon: Clock,
    trend: '-5 from yesterday',
    color: 'text-orange-600'
  },
  {
    title: 'Avg. Work Hours',
    value: '8.2h',
    description: 'This week',
    icon: TrendingUp,
    trend: '+0.3h from last week',
    color: 'text-purple-600'
  }
]

export function AdminStats() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm font-medium">
              {stat.title}
            </CardTitle>
            <stat.icon className={`h-3 w-3 sm:h-4 sm:w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-lg sm:text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">
              {stat.description}
            </p>
            <p className="text-xs text-green-600 mt-1">
              {stat.trend}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
