'use client'

import { useState, useEffect } from 'react'
import { MapPin, Clock, CheckCircle, XCircle, Camera } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/hooks/use-toast'
import { SelfieCapture } from '@/components/ui/selfie-capture'

export function AttendanceCard() {
  const [isCheckedIn, setIsCheckedIn] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [showSelfieCapture, setShowSelfieCapture] = useState(false)
  const [capturedSelfie, setCapturedSelfie] = useState<string | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const getCurrentLocation = (): Promise<{ lat: number; lng: number }> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported'))
        return
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          })
        },
        (error) => {
          reject(error)
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        }
      )
    })
  }

  const handleAttendance = async () => {
    setIsLoading(true)
    
    try {
      const currentLocation = await getCurrentLocation()
      setLocation(currentLocation)
      
      // Mock geofence check - in real app, this would be server-side
      const isInGeofence = true // Assume user is in valid location
      
      if (!isInGeofence) {
        toast({
          title: 'Location Error',
          description: 'You are not within the allowed work area.',
          variant: 'destructive'
        })
        return
      }

      // Show selfie capture modal
      setShowSelfieCapture(true)
    } catch (error) {
      toast({
        title: 'Location Error',
        description: 'Unable to get your location. Please enable GPS.',
        variant: 'destructive'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSelfieCapture = (selfieData: string) => {
    setCapturedSelfie(selfieData)
    setShowSelfieCapture(false)
    
    // Complete the attendance marking
    setIsCheckedIn(!isCheckedIn)
    
    toast({
      title: isCheckedIn ? 'Checked Out' : 'Checked In',
      description: `Successfully ${isCheckedIn ? 'checked out' : 'checked in'} with photo verification at ${currentTime.toLocaleTimeString()}`,
    })
  }

  return (
    <Card>
      <CardHeader className="pb-3 sm:pb-6">
        <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
          <Clock className="h-4 w-4 sm:h-5 sm:w-5" />
          Attendance Tracking
        </CardTitle>
        <CardDescription className="text-sm">
          Current time: {currentTime.toLocaleString()}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 sm:space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <Badge variant={isCheckedIn ? 'default' : 'secondary'} className="text-xs">
              {isCheckedIn ? (
                <>
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Checked In
                </>
              ) : (
                <>
                  <XCircle className="h-3 w-3 mr-1" />
                  Checked Out
                </>
              )}
            </Badge>
          </div>
          
          {location && (
            <div className="flex items-center gap-1 text-xs sm:text-sm text-gray-600">
              <MapPin className="h-3 w-3 sm:h-4 sm:w-4" />
              Location verified
            </div>
          )}
        </div>

        <Button 
          onClick={handleAttendance} 
          disabled={isLoading}
          className="w-full h-12 sm:h-10 text-base sm:text-sm"
          variant={isCheckedIn ? 'destructive' : 'default'}
        >
          {isLoading ? 'Getting location...' : isCheckedIn ? 'Check Out' : 'Check In'}
        </Button>

        {isCheckedIn && (
          <div className="text-xs sm:text-sm text-gray-600 text-center">
            Checked in at {currentTime.toLocaleTimeString()}
          </div>
        )}

        {showSelfieCapture && (
          <SelfieCapture
            isOpen={showSelfieCapture}
            onClose={() => setShowSelfieCapture(false)}
            onCapture={handleSelfieCapture}
            attendanceType={isCheckedIn ? 'checkout' : 'checkin'}
          />
        )}
      </CardContent>
    </Card>
  )
}
