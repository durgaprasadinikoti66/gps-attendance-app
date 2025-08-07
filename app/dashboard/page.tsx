import { redirect } from 'next/navigation'
import { DashboardHeader } from '@/components/dashboard/dashboard-header'
import { AttendanceCard } from '@/components/dashboard/attendance-card'
import { LocationCard } from '@/components/dashboard/location-card'
import { RecentActivity } from '@/components/dashboard/recent-activity'
import { AttendanceStats } from '@/components/dashboard/attendance-stats'

// Mock user data - in real app, this would come from authentication
const mockUser = {
  id: '1',
  name: 'Rajesh Kumar',
  email: 'rajesh.kumar@company.com',
  role: 'employee' as const,
  department: 'Engineering'
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader user={mockUser} />
      
      <main className="max-w-7xl mx-auto py-4 sm:py-6 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="lg:col-span-2">
            <AttendanceCard />
          </div>
          <div>
            <LocationCard />
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <AttendanceStats />
          <RecentActivity />
        </div>
      </main>
    </div>
  )
}
