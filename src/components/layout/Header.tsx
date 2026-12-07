import { Search, Bell, ChevronDown, Menu } from "lucide-react";

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-[72px] min-w-0 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 sm:h-[82px] sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="shrink-0 rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          aria-label="Ouvrir le menu"
        >
          <Menu size={23} />
        </button>

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-800 sm:text-base">
            Espace d'administration
          </p>
          <p className="hidden text-xs text-slate-400 sm:block">
            Bienvenue sur TCHOKOS Plus
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-4 lg:gap-5">
        {/* Recherche */}
        <div className="hidden w-48 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 lg:flex xl:w-64">
          <Search size={17} className="shrink-0 text-slate-400" />
          <input
            type="text"
            placeholder="Rechercher..."
            className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
          <span className="text-[10px] text-slate-400">⌘ K</span>
        </div>

        {/* Notifications */}
        <button
          type="button"
          className="relative rounded-xl p-2 text-slate-500 hover:bg-slate-100 sm:p-2.5"
          aria-label="Notifications"
        >
          <Bell size={20} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border-2 border-white bg-red-500 sm:right-2 sm:top-2" />
        </button>

        {/* Profil */}
        <div className="flex items-center gap-2 border-l border-slate-200 pl-2 sm:gap-3 sm:pl-4 lg:pl-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700 sm:h-10 sm:w-10">
            AD
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              Administrateur
            </p>
            <p className="text-xs text-slate-400">Propriétaire</p>
          </div>

          <ChevronDown size={16} className="hidden text-slate-400 sm:block" />
        </div>
      </div>
    </header>
  );
}
