import { redirect } from 'next/navigation'
import { LoginForm } from '@/components/auth/login-form'

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-md w-full space-y-8 p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">GPS Attendance</h1>
          <p className="mt-2 text-gray-600">Track attendance with precision</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
