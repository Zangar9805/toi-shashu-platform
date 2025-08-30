'use client'
import { useRef, useEffect } from 'react'

export function useCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  
  const getCanvas = () => canvasRef.current
  const getContext = () => canvasRef.current?.getContext('2d')
  
  return {
    canvasRef,
    getCanvas,
    getContext
  }
}