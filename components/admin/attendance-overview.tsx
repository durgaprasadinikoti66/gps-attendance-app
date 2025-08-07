import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

const departmentStats = [
  {
    name: 'Engineering',
    present: 28,
    total: 30,
    percentage: 93
  },
  {
    name: 'Marketing',
    present: 15,
    total: 18,
    percentage: 83
  },
  {
    name: 'Sales',
    present: 22,
    total: 25,
    percentage: 88
  },
  {
    name: 'HR',
    present: 8,
    total: 10,
    percentage: 80
  },
  {
    name: 'Finance',
    present: 12,
    total: 15,
    percentage: 80
  }
]

export function AttendanceOverview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Department Overview</CardTitle>
        <CardDescription>
          Attendance rates by department today
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {departmentStats.map((dept, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">{dept.name}</span>
              <span className="text-sm text-gray-600">
                {dept.present}/{dept.total} ({dept.percentage}%)
              </span>
            </div>
            <Progress value={dept.percentage} className="h-2" />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
