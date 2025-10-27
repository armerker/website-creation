import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/">
            <h1 className="text-2xl font-bold text-blue-600 cursor-pointer">
              Северяночка
            </h1>
          </Link>
          <nav>
            <Link href="/">
              <span className="text-gray-700 hover:text-blue-600 cursor-pointer">
                Главная
              </span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}