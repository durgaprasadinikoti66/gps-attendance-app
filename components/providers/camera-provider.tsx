'use client'

import { createContext, useContext, useState, useRef } from 'react'

interface CameraContextType {
  isOpen: boolean
  openCamera: () => Promise<void>
  closeCamera: () => void
  capturePhoto: () => Promise<string | null>
  stream: MediaStream | null
  videoRef: React.RefObject<HTMLVideoElement>
}

const CameraContext = createContext<CameraContextType | undefined>(undefined)

export function CameraProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const openCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: false
      })
      
      setStream(mediaStream)
      setIsOpen(true)
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
    } catch (error) {
      console.error('Error accessing camera:', error)
      throw error
    }
  }

  const closeCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop())
      setStream(null)
    }
    setIsOpen(false)
  }

  const capturePhoto = async (): Promise<string | null> => {
    if (!videoRef.current || !stream) return null

    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')
    
    if (!context) return null

    canvas.width = videoRef.current.videoWidth
    canvas.height = videoRef.current.videoHeight
    
    context.drawImage(videoRef.current, 0, 0)
    
    return canvas.toDataURL('image/jpeg', 0.8)
  }

  return (
    <CameraContext.Provider value={{
      isOpen,
      openCamera,
      closeCamera,
      capturePhoto,
      stream,
      videoRef
    }}>
      {children}
    </CameraContext.Provider>
  )
}

export function useCamera() {
  const context = useContext(CameraContext)
  if (context === undefined) {
    throw new Error('useCamera must be used within a CameraProvider')
  }
  return context
}
