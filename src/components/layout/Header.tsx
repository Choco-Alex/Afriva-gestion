import { Search, Bell, ChevronDown, Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-slate-200 bg-white px-8">
      <div className="flex items-center gap-4">
        <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
          <Menu size={21} />
        </button>

        <div>
          <p className="text-sm font-semibold text-slate-800">
            Espace d'administration
          </p>
          <p className="text-xs text-slate-400">Bienvenue sur TCHOKOS Plus</p>
        </div>
      </div>

      <div className="flex items-center gap-5">
        {/* Recherche */}
        <div className="hidden w-64 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 md:flex">
          <Search size={17} className="text-slate-400" />
          <input
            type="text"
            placeholder="Rechercher..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
          <span className="text-[10px] text-slate-400">⌘ K</span>
        </div>

        {/* Notifications */}
        <button className="relative rounded-xl p-2.5 text-slate-500 hover:bg-slate-100">
          <Bell size={21} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
        </button>

        {/* Profil */}
        <div className="flex cursor-pointer items-center gap-3 border-l border-slate-200 pl-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
            AD
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              Administrateur
            </p>
            <p className="text-xs text-slate-400">Propriétaire</p>
          </div>

          <ChevronDown size={16} className="text-slate-400" />
        </div>
      </div>
    </header>
  );
}
