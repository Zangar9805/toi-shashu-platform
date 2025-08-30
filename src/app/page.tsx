export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center text-white">
          <h1 className="text-5xl font-bold mb-6">Toi-Shashu.kz</h1>
          <p className="text-xl mb-12">Жаңа буынның креативті платформасы</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-2">📋 Приглашения</h3>
              <p className="text-sm opacity-80">Создавай красивые приглашения</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-2">🎁 Бонбоньерка</h3>
              <p className="text-sm opacity-80">Дизайн упаковки подарков</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-2">🎬 Видео</h3>
              <p className="text-sm opacity-80">Видео приглашения</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-2">🌐 Сайты</h3>
              <p className="text-sm opacity-80">Сайт для мероприятий</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}