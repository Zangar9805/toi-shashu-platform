import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl font-bold text-blue-600">
            Toi-Shashu.kz
          </Link>
          
          <div className="flex space-x-6">
            <Link href="/invitation" className="hover:text-blue-600 transition-colors">
              Приглашения
            </Link>
            <Link href="/bonbonniere" className="hover:text-blue-600 transition-colors">
              Бонбоньерка
            </Link>
            <Link href="/video" className="hover:text-blue-600 transition-colors">
              Видео
            </Link>
            <Link href="/website" className="hover:text-blue-600 transition-colors">
              Сайты
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}