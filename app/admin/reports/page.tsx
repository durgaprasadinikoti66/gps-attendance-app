import { AdminHeader } from '@/components/admin/admin-header'
import { ReportsManagement } from '@/components/admin/reports-management'

const mockAdmin = {
  id: '1',
  name: 'Admin User',
  email: 'admin@company.com',
  role: 'admin' as const
}

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader user={mockAdmin} />
      
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <ReportsManagement />
      </main>
    </div>
  )
}
