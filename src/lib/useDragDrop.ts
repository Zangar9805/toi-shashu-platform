'use client'
import { useState, useCallback } from 'react'
import { TextPosition } from '@/types/invitation'

interface UseDragDropProps {
  textPositions: Record<string, TextPosition>
  onPositionChange: (positions: Record<string, TextPosition>) => void
  canvasRef: React.RefObject<HTMLCanvasElement>
  textBounds: Array<{x: number, y: number, width: number, height: number, id: string}>
}

export function useDragDrop({ textPositions, onPositionChange, canvasRef, textBounds }: UseDragDropProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [dragTarget, setDragTarget] = useState<string | null>(null)
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 })
  const [activeBlock, setActiveBlock] = useState<string | null>(null)

  const getMousePos = useCallback((e: MouseEvent | TouchEvent) => {
    if (!canvasRef.current) return { x: 0, y: 0 }
    
    const rect = canvasRef.current.getBoundingClientRect()
    const scaleX = canvasRef.current.width / rect.width
    const scaleY = canvasRef.current.height / rect.height
    
    const clientX = 'touches' in e ? e.touches[0]?.clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0]?.clientY : e.clientY
    
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    }
  }, [canvasRef])

  const getTextAtPosition = useCallback((x: number, y: number) => {
    for (const bound of textBounds) {
      if (x >= bound.x && x <= bound.x + bound.width &&
          y >= bound.y && y <= bound.y + bound.height) {
        return bound.id
      }
    }
    return null
  }, [textBounds])

  const handleMouseDown = useCallback((e: MouseEvent) => {
    const mousePos = getMousePos(e)
    const textId = getTextAtPosition(mousePos.x, mousePos.y)
    
    if (textId) {
      setIsDragging(true)
      setDragTarget(textId)
      setLastMousePos(mousePos)
      setActiveBlock(textId)
      e.preventDefault()
    }
  }, [getMousePos, getTextAtPosition])

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging && dragTarget) {
      const mousePos = getMousePos(e)
      const deltaX = mousePos.x - lastMousePos.x
      const deltaY = mousePos.y - lastMousePos.y
      
      const newPositions = { ...textPositions }
      newPositions[dragTarget] = {
        x: Math.max(30, Math.min(370, newPositions[dragTarget].x + deltaX)),
        y: Math.max(30, Math.min(570, newPositions[dragTarget].y + deltaY))
      }
      
      onPositionChange(newPositions)
      setLastMousePos(mousePos)
    }
  }, [isDragging, dragTarget, lastMousePos, textPositions, onPositionChange, getMousePos])

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
    setDragTarget(null)
  }, [])

  return {
    activeBlock,
    setActiveBlock,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp
  }
}