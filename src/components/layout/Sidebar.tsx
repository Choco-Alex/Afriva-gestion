import {
  LayoutDashboard,
  Store,
  Package,
  ShoppingCart,
  ClipboardList,
  Users,
  Truck,
  Wallet,
  BarChart3,
  Settings,
  ChevronDown,
  Boxes,
  ShieldCheck,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuGroups = [
  {
    title: "PRINCIPAL",
    items: [
      { label: "Tableau de bord", path: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "GESTION COMMERCIALE",
    items: [
      { label: "Boutiques", path: "/boutiques", icon: Store },
      { label: "Produits", path: "/produits", icon: Package },
      { label: "Gestion des stocks", path: "/stocks", icon: Boxes },
      { label: "Ventes & Caisses", path: "/ventes", icon: ShoppingCart },
      { label: "Commandes", path: "/commandes", icon: ClipboardList },
    ],
  },
  {
    title: "RESSOURCES",
    items: [
      { label: "Clients", path: "/clients", icon: Users },
      { label: "Fournisseurs", path: "/fournisseurs", icon: Truck },
      { label: "Finances", path: "/finances", icon: Wallet },
      { label: "Personnel", path: "/personnel", icon: ShieldCheck },
    ],
  },
  {
    title: "ANALYSES",
    items: [{ label: "Rapports", path: "/rapports", icon: BarChart3 }],
  },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <aside
      className={`fixed left-0 top-0 z-50 flex h-[100dvh] w-[260px] flex-col bg-[#172554] text-white shadow-2xl transition-transform duration-300 ease-in-out ${
        isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      }`}
    >
      {/* Logo */}
      <div className="flex h-[82px] shrink-0 items-center justify-between gap-3 border-b border-white/10 px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F59E0B] text-xl font-black text-[#172554]">
            T
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-wide">
              TCHOKOS<span className="text-[#F59E0B]">+</span>
            </h1>
            <p className="text-[10px] tracking-[2px] text-blue-200">
              BUSINESS MANAGEMENT
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-2 text-blue-200 hover:bg-white/10 md:hidden"
          aria-label="Fermer le menu"
        >
          <X size={21} />
        </button>
      </div>

      {/* Entreprise */}
      <div className="mx-4 mt-5 flex shrink-0 items-center gap-3 rounded-xl bg-white/10 p-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-400/20">
          <Store size={19} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">Mon entreprise</p>
          <p className="text-xs text-blue-200">Administration</p>
        </div>

        <ChevronDown size={16} className="text-blue-200" />
      </div>

      {/* Navigation */}
      <nav className="mt-6 min-h-0 flex-1 space-y-7 overflow-y-auto overscroll-contain px-4 pb-5">
        {menuGroups.map((group) => (
          <div key={group.title}>
            <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.5px] text-blue-300/60">
              {group.title}
            </p>

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end
                    onClick={onClose}
                    className={({ isActive }) =>
                      `group flex items-center gap-3 rounded-lg px-3 py-3 text-[13px] font-medium transition-all ${
                        isActive
                          ? "bg-[#2563EB] text-white shadow-lg shadow-blue-950/20"
                          : "text-blue-100/75 hover:bg-white/10 hover:text-white"
                      }`
                    }
                  >
                    <Icon size={19} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Paramètres */}
      <div className="shrink-0 border-t border-white/10 p-4">
        <NavLink
          to="/parametres"
          onClick={onClose}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
              isActive
                ? "bg-[#2563EB] text-white"
                : "text-blue-100/75 hover:bg-white/10"
            }`
          }
        >
          <Settings size={19} />
          Paramètres
        </NavLink>

        <div className="mt-4 flex items-center gap-2 px-2 text-[10px] text-blue-300/50">
          <span className="h-2 w-2 rounded-full bg-green-400" />
          TCHOKOS Plus v1.0
        </div>
      </div>
    </aside>
  );
}
