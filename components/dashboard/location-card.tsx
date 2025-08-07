'use client'

import { useState, useEffect } from 'react'
import { MapPin, Wifi, Signal } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function LocationCard() {
  const [location, setLocation] = useState<{
    lat: number
    lng: number
    accuracy: number
  } | null>(null)
  const [isInGeofence, setIsInGeofence] = useState(false)

  useEffect(() => {
    if (navigator.geolocation) {
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy
          })
          
          // Mock geofence check
          setIsInGeofence(true)
        },
        (error) => {
          console.error('Location error:', error)
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        }
      )

      return () => navigator.geolocation.clearWatch(watchId)
    }
  }, [])

  return (
    <Card>
      <CardHeader className="pb-3 sm:pb-6">
        <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
          <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
          Location Status
        </CardTitle>
        <CardDescription className="text-sm">
          Real-time location monitoring
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 sm:space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <span className="text-sm font-medium">Geofence Status</span>
          <Badge variant={isInGeofence ? 'default' : 'destructive'} className="text-xs w-fit">
            {isInGeofence ? 'Inside Work Area' : 'Outside Work Area'}
          </Badge>
        </div>

        {location && (
          <>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span>Latitude</span>
                <span className="font-mono text-xs">{location.lat.toFixed(6)}</span>
              </div>
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span>Longitude</span>
                <span className="font-mono text-xs">{location.lng.toFixed(6)}</span>
              </div>
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span>Accuracy</span>
                <span className="text-xs">{Math.round(location.accuracy)}m</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs sm:text-sm text-green-600">
              <Signal className="h-3 w-3 sm:h-4 sm:w-4" />
              GPS signal strong
            </div>
          </>
        )}

        {!location && (
          <div className="text-xs sm:text-sm text-gray-500 text-center py-4">
            Acquiring GPS location...
          </div>
        )}
      </CardContent>
    </Card>
  )
}
