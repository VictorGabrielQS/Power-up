// components/Navbar.jsx
export function Navbar() {
  return (
    <header className="bg-white dark:bg-zinc-800 shadow sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex-shrink-0">
          <span className="text-xl font-bold text-zinc-900 dark:text-white">Meu Dashboard</span>
        </div>
        <nav className="flex space-x-4">
          <a href="#" className="text-zinc-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400">Início</a>
          <a href="#" className="text-zinc-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400">Configurações</a>
          {/* Outros links de navegação... */}
        </nav>
      </div>
    </header>
  );
}