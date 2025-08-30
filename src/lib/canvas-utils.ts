export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    
    img.onload = () => resolve(img)
    
    img.onerror = () => {
      console.warn(`Не удалось загрузить ${src}, используем fallback`)
      // Пробуем загрузить заглушку
      const fallbackImg = new Image()
      fallbackImg.onload = () => resolve(fallbackImg)
      fallbackImg.onerror = () => reject(new Error('Fallback тоже не загрузился'))
      fallbackImg.src = '/img/templates/placeholder.svg'
    }
    
    img.src = src
  })
}

// Остальные функции остаются без изменений...

export function drawBackground(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  image?: HTMLImageElement,
  overlayOpacity = 0.3
) {
  if (image) {
    const imgAspect = image.width / image.height
    const canvasAspect = canvas.width / canvas.height
    
    let drawWidth, drawHeight, offsetX, offsetY
    
    if (imgAspect > canvasAspect) {
      drawHeight = canvas.height
      drawWidth = drawHeight * imgAspect
      offsetX = (canvas.width - drawWidth) / 2
      offsetY = 0
    } else {
      drawWidth = canvas.width
      drawHeight = drawWidth / imgAspect
      offsetX = 0
      offsetY = (canvas.height - drawHeight) / 2
    }
    
    ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight)
  } else {
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
    gradient.addColorStop(0, '#ff9a9e')
    gradient.addColorStop(1, '#fad0c4')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }
  
  ctx.fillStyle = `rgba(0, 0, 0, ${overlayOpacity})`
  ctx.fillRect(0, 0, canvas.width, canvas.height)
}

export function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  blockId?: string,
  activeBlock?: string | null
) {
  if (!text.trim()) return { height: 0, bounds: null }
  
  const words = text.split(' ')
  let line = ''
  const lines: string[] = []
  
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' '
    const metrics = ctx.measureText(testLine)
    const testWidth = metrics.width
    
    if (testWidth > maxWidth && n > 0) {
      lines.push(line.trim())
      line = words[n] + ' '
    } else {
      line = testLine
    }
  }
  lines.push(line.trim())
  
  const totalHeight = lines.length * lineHeight
  const startY = y - totalHeight / 2
  
  // Область для кликов
  const bounds = {
    x: x - maxWidth/2,
    y: startY - lineHeight/2,
    width: maxWidth,
    height: totalHeight + lineHeight,
    id: blockId || ''
  }
  
  // Подсветка активного блока
  if (blockId === activeBlock) {
    ctx.save()
    ctx.fillStyle = 'rgba(59, 130, 246, 0.2)'
    ctx.fillRect(bounds.x, bounds.y, bounds.width, bounds.height)
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.8)'
    ctx.lineWidth = 2
    ctx.strokeRect(bounds.x, bounds.y, bounds.width, bounds.height)
    ctx.restore()
  }
  
  lines.forEach((lineText, index) => {
    ctx.fillText(lineText, x, startY + (index * lineHeight))
  })
  
  return { height: totalHeight, bounds }
}