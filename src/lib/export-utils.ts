export function downloadCanvasAsImage(canvas: HTMLCanvasElement, format: 'png' | 'jpg', filename = 'invitation') {
  const link = document.createElement('a')
  link.download = `${filename}.${format}`
  
  if (format === 'jpg') {
    // Для JPG создаем белый фон
    const tempCanvas = document.createElement('canvas')
    const tempCtx = tempCanvas.getContext('2d')
    if (!tempCtx) return
    
    tempCanvas.width = canvas.width
    tempCanvas.height = canvas.height
    
    tempCtx.fillStyle = 'white'
    tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height)
    tempCtx.drawImage(canvas, 0, 0)
    
    link.href = tempCanvas.toDataURL('image/jpeg', 0.9)
  } else {
    link.href = canvas.toDataURL('image/png')
  }
  
  link.click()
}

export async function downloadCanvasAsPDF(canvas: HTMLCanvasElement, filename = 'invitation') {
  // Динамический импорт jsPDF
  const jsPDF = await import('jspdf')
  const pdf = new jsPDF.default('p', 'mm', 'a4')
  
  const imgData = canvas.toDataURL('image/png')
  
  const pdfWidth = pdf.internal.pageSize.getWidth()
  const pdfHeight = pdf.internal.pageSize.getHeight()
  const canvasAspectRatio = canvas.width / canvas.height
  const pdfAspectRatio = pdfWidth / pdfHeight
  
  let renderWidth, renderHeight
  
  if (canvasAspectRatio < pdfAspectRatio) {
    renderHeight = pdfHeight
    renderWidth = pdfHeight * canvasAspectRatio
  } else {
    renderWidth = pdfWidth
    renderHeight = pdfWidth / canvasAspectRatio
  }
  
  const x = (pdfWidth - renderWidth) / 2
  const y = (pdfHeight - renderHeight) / 2
  
  pdf.addImage(imgData, 'PNG', x, y, renderWidth, renderHeight)
  pdf.save(`${filename}.pdf`)
}

export function saveProject(data: any, filename = 'invitation-project') {
  const dataStr = JSON.stringify(data, null, 2)
  const dataBlob = new Blob([dataStr], { type: 'application/json' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(dataBlob)
  link.download = `${filename}.json`
  link.click()
}