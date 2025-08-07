'use client'

import { useState, useEffect } from 'react'
import { Camera, X, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useCamera } from '@/components/providers/camera-provider'
import { useToast } from '@/hooks/use-toast'

interface SelfieCaptureProps {
  isOpen: boolean
  onClose: () => void
  onCapture: (photoData: string) => void
  attendanceType: 'checkin' | 'checkout'
}

export function SelfieCapture({ isOpen, onClose, onCapture, attendanceType }: SelfieCaptureProps) {
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null)
  const [isCapturing, setIsCapturing] = useState(false)
  const { openCamera, closeCamera, capturePhoto, videoRef, stream } = useCamera()
  const { toast } = useToast()

  useEffect(() => {
    if (isOpen) {
      initializeCamera()
    } else {
      closeCamera()
      setCapturedPhoto(null)
    }

    return () => {
      closeCamera()
    }
  }, [isOpen])

  const initializeCamera = async () => {
    try {
      await openCamera()
    } catch (error) {
      toast({
        title: 'Camera Error',
        description: 'Unable to access camera. Please allow camera permissions.',
        variant: 'destructive'
      })
      onClose()
    }
  }

  const handleCapture = async () => {
    setIsCapturing(true)
    try {
      const photoData = await capturePhoto()
      if (photoData) {
        setCapturedPhoto(photoData)
      }
    } catch (error) {
      toast({
        title: 'Capture Error',
        description: 'Failed to capture photo. Please try again.',
        variant: 'destructive'
      })
    }
    setIsCapturing(false)
  }

  const handleRetake = () => {
    setCapturedPhoto(null)
  }

  const handleConfirm = () => {
    if (capturedPhoto) {
      onCapture(capturedPhoto)
    }
  }

  const handleClose = () => {
    closeCamera()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5" />
            Take Selfie for {attendanceType === 'checkin' ? 'Check-in' : 'Check-out'}
          </DialogTitle>
          <DialogDescription>
            Please take a clear selfie to verify your attendance
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
            {!capturedPhoto ? (
              <>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
                {stream && (
                  <div className="absolute inset-0 border-2 border-dashed border-white/50 rounded-lg flex items-center justify-center">
                    <div className="w-48 h-48 border-2 border-white rounded-full"></div>
                  </div>
                )}
              </>
            ) : (
              <img
                src={capturedPhoto || "/placeholder.svg"}
                alt="Captured selfie"
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <div className="flex justify-center gap-4">
            {!capturedPhoto ? (
              <>
                <Button variant="outline" onClick={handleClose}>
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
                <Button 
                  onClick={handleCapture} 
                  disabled={isCapturing || !stream}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Camera className="h-4 w-4 mr-2" />
                  {isCapturing ? 'Capturing...' : 'Capture'}
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" onClick={handleRetake}>
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Retake
                </Button>
                <Button onClick={handleConfirm} className="bg-green-600 hover:bg-green-700">
                  Confirm & {attendanceType === 'checkin' ? 'Check In' : 'Check Out'}
                </Button>
              </>
            )}
          </div>

          <div className="text-center text-sm text-gray-600">
            <p>Make sure your face is clearly visible and well-lit</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
