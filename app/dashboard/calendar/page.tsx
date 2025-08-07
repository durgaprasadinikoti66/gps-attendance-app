import { DashboardHeader } from '@/components/dashboard/dashboard-header'
import { AttendanceCalendar } from '@/components/dashboard/attendance-calendar'
import { LeaveBalance } from '@/components/dashboard/leave-balance'

const mockUser = {
  id: '1',
  name: 'Rajesh Kumar',
  email: 'rajesh.kumar@company.com',
  role: 'employee' as const,
  department: 'Engineering',
  employeeId: 'EMP001'
}

export default function CalendarPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader user={mockUser} />
      
      <main className="max-w-7xl mx-auto py-4 sm:py-6 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="lg:col-span-2">
            <AttendanceCalendar />
          </div>
          <div>
            <LeaveBalance />
          </div>
        </div>
      </main>
    </div>
  )
}
