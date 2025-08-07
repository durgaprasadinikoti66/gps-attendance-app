import { AdminHeader } from '@/components/admin/admin-header'
import { EmployeeList } from '@/components/admin/employee-list'
import { AttendanceOverview } from '@/components/admin/attendance-overview'
import { GeofenceManager } from '@/components/admin/geofence-manager'
import { AdminStats } from '@/components/admin/admin-stats'

const mockAdmin = {
  id: '1',
  name: 'Suresh Patel',
  email: 'admin@company.com',
  role: 'admin' as const
}

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader user={mockAdmin} />
      
      <main className="max-w-7xl mx-auto py-4 sm:py-6 px-4 sm:px-6 lg:px-8">
        <AdminStats />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8">
          <AttendanceOverview />
          <GeofenceManager />
        </div>
        
        <div className="mt-6 sm:mt-8">
          <EmployeeList />
        </div>
      </main>
    </div>
  )
}
