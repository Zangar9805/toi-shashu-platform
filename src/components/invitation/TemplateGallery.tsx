'use client'
import { useState } from 'react'

interface Template {
  id: string
  name: string
  image: string
  category: string
}

interface TemplateGalleryProps {
  onSelectTemplate: (template: Template) => void
  selectedTemplate?: string
}

const templates: Template[] = [
  { id: 'wedding1', name: 'Свадьба Классик', image: '/img/templates/wedding1.jpg', category: 'wedding' },
  { id: 'wedding2', name: 'Свадьба Элегант', image: '/img/templates/wedding2.jpg', category: 'wedding' },
  { id: 'birthday1', name: 'День рождения', image: '/img/templates/birthday1.jpg', category: 'birthday' },
  { id: 'party1', name: 'Вечеринка', image: '/img/templates/party1.jpg', category: 'party' },
  { id: 'business1', name: 'Деловое', image: '/img/templates/business1.jpg', category: 'business' },
  { id: 'placeholder', name: 'Заглушка', image: '/img/templates/placeholder.svg', category: 'wedding' },
]

export default function TemplateGallery({ onSelectTemplate, selectedTemplate }: TemplateGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all')
  
  const categories = [
    { id: 'all', name: '🎨 Все' },
    { id: 'wedding', name: '💒 Свадьба' },
    { id: 'birthday', name: '🎂 День рождения' },
    { id: 'party', name: '🎉 Вечеринка' },
    { id: 'business', name: '💼 Деловое' },
  ]

  const filteredTemplates = activeCategory === 'all' 
    ? templates 
    : templates.filter(t => t.category === activeCategory)

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 mb-4">
      <h3 className="text-lg font-semibold mb-4">📋 Выберите шаблон</h3>
      
      {/* Категории */}
      <div className="flex gap-2 mb-4 overflow-x-auto">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`px-3 py-1 rounded-full text-sm whitespace-nowrap transition-colors ${
              activeCategory === category.id
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 hover:bg-gray-300'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Сетка шаблонов */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-60 overflow-y-auto">
        {filteredTemplates.map(template => (
          <div
            key={template.id}
            onClick={() => onSelectTemplate(template)}
            className={`relative cursor-pointer rounded-lg overflow-hidden transition-all hover:scale-105 ${
              selectedTemplate === template.id ? 'ring-2 ring-blue-500' : ''
            }`}
          >
            <div 
              className="w-full h-24 bg-gradient-to-br from-gray-200 to-gray-300"
              style={{
                backgroundImage: `url(${template.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white text-xs p-1">
              {template.name}
            </div>
            {selectedTemplate === template.id && (
              <div className="absolute top-1 right-1 bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                ✓
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}