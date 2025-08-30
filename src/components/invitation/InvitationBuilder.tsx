'use client'
import { useState, useEffect } from 'react'
import { InvitationData } from '@/types/invitation'
import { useCanvas } from '@/lib/useCanvas'
import { useDragDrop } from '@/lib/useDragDrop'
import { drawBackground, wrapText, loadImage } from '@/lib/canvas-utils'
import { downloadCanvasAsImage, downloadCanvasAsPDF, saveProject } from '@/lib/export-utils'
import TemplateGallery from './TemplateGallery'
import ImageUpload from './ImageUpload'

export default function InvitationBuilder() {
  const { canvasRef, getContext, getCanvas } = useCanvas()
  const [backgroundImage, setBackgroundImage] = useState<HTMLImageElement>()
  const [textBounds, setTextBounds] = useState<Array<{x: number, y: number, width: number, height: number, id: string}>>([])
  const [showTemplates, setShowTemplates] = useState(false)
  const [customImageUrl, setCustomImageUrl] = useState<string>()
  
  const [data, setData] = useState<InvitationData>({
    invitationTo: 'Құрметті достар мен әріптестер!',
    mainText: 'Сіздерді, мерейлі 50 жас мерейтойымыз арнайы жайылған дастарханымызның қадірлі қонағы болуға шақырамыз!',
    dateTime: '12 қаңтар / сағат 19:30',
    location: 'Жетібай ауылы, "Достық" мейрамханасы',
    hosts: 'Той иелері: Ержан - Гүлшат',
    textPositions: {
      invitationTo: { x: 200, y: 120 },
      mainText: { x: 200, y: 220 },
      dateTime: { x: 200, y: 320 },
      location: { x: 200, y: 400 },
      hosts: { x: 200, y: 500 }
    },
    blockSettings: {
      invitationTo: { fontSize: 16, textWidth: 300, fontFamily: 'Arial', color: '#ffffff' },
      mainText: { fontSize: 24, textWidth: 340, fontFamily: 'Arial', color: '#ffffff' },
      dateTime: { fontSize: 19, textWidth: 320, fontFamily: 'Arial', color: '#ffffff' },
      location: { fontSize: 17, textWidth: 310, fontFamily: 'Arial', color: '#ffffff' },
      hosts: { fontSize: 18, textWidth: 320, fontFamily: 'Arial', color: '#ffffff' }
    },
    template: 'wedding',
    lineSpacing: 1.2,
    overlayOpacity: 30,
    isBold: false,
    isItalic: false
  })

  const { activeBlock, handleMouseDown, handleMouseMove, handleMouseUp } = useDragDrop({
    textPositions: data.textPositions,
    onPositionChange: (positions) => setData({...data, textPositions: positions}),
    canvasRef,
    textBounds
  })

  // Функции для работы с шаблонами
  const handleTemplateSelect = (template: any) => {
    setData({...data, template: template.id})
    loadImage(template.image)
      .then(setBackgroundImage)
      .catch(console.error)
    setShowTemplates(false)
  }

  const handleImageUpload = (imageUrl: string) => {
    setCustomImageUrl(imageUrl)
    loadImage(imageUrl)
      .then(setBackgroundImage)
      .catch(console.error)
  }

  // Функции экспорта
  const handleDownloadPNG = () => {
    const canvas = getCanvas()
    if (canvas) downloadCanvasAsImage(canvas, 'png')
  }

  const handleDownloadJPG = () => {
    const canvas = getCanvas()
    if (canvas) downloadCanvasAsImage(canvas, 'jpg')
  }

  const handleDownloadPDF = async () => {
    const canvas = getCanvas()
    if (canvas) await downloadCanvasAsPDF(canvas)
  }

  const handleSaveProject = () => {
    saveProject(data)
  }

  // Функция отрисовки
  const updateCanvas = () => {
    const ctx = getContext()
    const canvas = getCanvas()
    if (!ctx || !canvas) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    const newTextBounds: typeof textBounds = []
    
    drawBackground(ctx, canvas, backgroundImage, data.overlayOpacity / 100)
    
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    
    Object.entries(data.textPositions).forEach(([blockId, position]) => {
      const settings = data.blockSettings[blockId]
      const text = data[blockId as keyof InvitationData] as string
      
      if (!text || !settings) return
      
      ctx.fillStyle = settings.color
      ctx.font = `${settings.fontSize}px ${settings.fontFamily}`
      
      const lineHeight = settings.fontSize * data.lineSpacing
      const result = wrapText(ctx, text, position.x, position.y, settings.textWidth, lineHeight, blockId, activeBlock)
      
      if (result.bounds) {
        newTextBounds.push(result.bounds)
      }
    })
    
    setTextBounds(newTextBounds)
  }

  // События мыши
  useEffect(() => {
    const canvas = getCanvas()
    if (!canvas) return

    canvas.addEventListener('mousedown', handleMouseDown as any)
    document.addEventListener('mousemove', handleMouseMove as any)
    document.addEventListener('mouseup', handleMouseUp)

    return () => {
      canvas.removeEventListener('mousedown', handleMouseDown as any)
      document.removeEventListener('mousemove', handleMouseMove as any)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [handleMouseDown, handleMouseMove, handleMouseUp])

  useEffect(() => {
    loadImage('https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=600&fit=crop')
      .then(setBackgroundImage)
      .catch(console.error)
  }, [])

  useEffect(() => {
    updateCanvas()
  }, [data, backgroundImage, activeBlock])

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Левая панель - шаблоны (выдвижная) */}
      <div className={`transition-all duration-300 ${showTemplates ? 'w-80' : 'w-0'} overflow-hidden`}>
        {showTemplates && (
          <div className="w-80 bg-gray-50 p-4 overflow-y-auto">
            <TemplateGallery
              onSelectTemplate={handleTemplateSelect}
              selectedTemplate={data.template}
            />
            <ImageUpload onImageUpload={handleImageUpload} />
          </div>
        )}
      </div>

      {/* Центральная область - Canvas */}
      <div className="flex-1 flex flex-col items-center justify-start p-8">
        {/* Кнопка управления шаблонами */}
        <div className="mb-4">
          <button
            onClick={() => setShowTemplates(!showTemplates)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors shadow-lg"
          >
            {showTemplates ? '❌ Скрыть шаблоны' : '🎨 Выбрать шаблон'}
          </button>
        </div>

        {/* Canvas */}
        <div className="bg-white rounded-lg shadow-lg p-4">
          <canvas 
            ref={canvasRef}
            width={400}
            height={600}
            className="border rounded-lg cursor-grab active:cursor-grabbing"
          />
          <p className="text-sm text-gray-500 mt-2 text-center">
            💡 Кликните и перетащите текст для перемещения
          </p>
        </div>
      </div>
      
      {/* Правая панель управления */}
      <div className="w-80 bg-white shadow-lg p-6 overflow-y-auto">
        <h3 className="text-lg font-semibold mb-4">Настройки</h3>
        
        {activeBlock && (
          <div className="mb-4 p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-600 font-medium">
              ✏️ Редактируется: {activeBlock}
            </p>
          </div>
        )}
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">👥 Шақырту иелері</label>
            <input
              type="text"
              value={data.invitationTo}
              onChange={(e) => setData({...data, invitationTo: e.target.value})}
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">📝 Шақырту мәтіні</label>
            <textarea
              value={data.mainText}
              onChange={(e) => setData({...data, mainText: e.target.value})}
              className="w-full p-2 border rounded-lg h-20 resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">⏰ Уақыты</label>
            <input
              type="text"
              value={data.dateTime}
              onChange={(e) => setData({...data, dateTime: e.target.value})}
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">📍 Мекен-жайымыз</label>
            <input
              type="text"
              value={data.location}
              onChange={(e) => setData({...data, location: e.target.value})}
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">🎭 Той иелері</label>
            <input
              type="text"
              value={data.hosts}
              onChange={(e) => setData({...data, hosts: e.target.value})}
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">📐 Межстрочный интервал: {data.lineSpacing}</label>
            <input
              type="range"
              min="1.0"
              max="2.5"
              step="0.1"
              value={data.lineSpacing}
              onChange={(e) => setData({...data, lineSpacing: parseFloat(e.target.value)})}
              className="w-full"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">🌫️ Затемнение: {data.overlayOpacity}%</label>
            <input
              type="range"
              min="0"
              max="80"
              value={data.overlayOpacity}
              onChange={(e) => setData({...data, overlayOpacity: parseInt(e.target.value)})}
              className="w-full"
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setData({...data, isBold: !data.isBold})}
              className={`flex-1 py-2 px-3 rounded-lg font-bold transition-colors ${
                data.isBold 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              B
            </button>
            <button
              onClick={() => setData({...data, isItalic: !data.isItalic})}
              className={`flex-1 py-2 px-3 rounded-lg italic transition-colors ${
                data.isItalic 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              I
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-gray-200 mt-6">
          <h4 className="text-md font-semibold mb-4">📥 Скачать</h4>
          
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleDownloadPNG}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              PNG
            </button>
            
            <button
              onClick={handleDownloadJPG}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              JPG
            </button>
            
            <button
              onClick={handleDownloadPDF}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              PDF
            </button>
            
            <button
              onClick={handleSaveProject}
              className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              Проект
            </button>
          </div>
          
          <p className="text-xs text-gray-500 mt-3 text-center">
            💾 PNG - с прозрачностью<br/>
            🖼️ JPG - с белым фоном<br/>  
            📄 PDF - для печати
          </p>
        </div>
      </div>
    </div>
  )
}