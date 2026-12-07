import {
  Wallet,
  TrendingUp,
  ShoppingCart,
  Package,
  Store,
  ArrowUpRight,
  CalendarDays,
} from "lucide-react";

import StatCard from "./components/StatCard";
import SalesChart from "./components/SalesChart";
import RecentSales from "./components/RecentSales";
import StockAlerts from "./components/StockAlerts";

export default function Dashboard() {
  return (
    <div className="space-y-7">
      {/* En-tête */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Tableau de bord</h1>
          <p className="mt-1 text-sm text-slate-500">
            Voici un aperçu de votre activité commerciale.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm hover:bg-slate-50">
          <CalendarDays size={17} />1 - 7 Décembre 2026
        </button>
      </div>

      {/* Indicateurs */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Chiffre d'affaires"
          value="8 450 000"
          percentage="+12,8%"
          description="Comparé à la période précédente"
          icon={Wallet}
          color="#2563EB"
          background="#EFF6FF"
        />

        <StatCard
          title="Bénéfice net"
          value="2 180 000"
          percentage="+8,4%"
          description="Comparé à la période précédente"
          icon={TrendingUp}
          color="#059669"
          background="#ECFDF5"
        />

        <StatCard
          title="Nombre de ventes"
          value="1 284"
          percentage="+15,2%"
          description="Transactions réalisées"
          icon={ShoppingCart}
          color="#EA580C"
          background="#FFF7ED"
        />

        <StatCard
          title="Valeur du stock"
          value="24 650 000"
          percentage="+5,2%"
          description="Valeur estimée des marchandises"
          icon={Package}
          color="#7C3AED"
          background="#F5F3FF"
        />
      </div>

      {/* Informations boutiques */}
      <div className="rounded-2xl bg-[#172554] p-6 text-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-blue-200">
              <Store size={18} />
              <span className="text-xs font-medium uppercase tracking-wider">
                Votre réseau commercial
              </span>
            </div>

            <h2 className="text-xl font-bold">4 boutiques actives</h2>

            <p className="mt-1 text-sm text-blue-200">
              3 boutiques et 1 entrepôt sous votre supervision.
            </p>
          </div>

          <button className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-medium transition hover:bg-white/20">
            Voir les boutiques
            <ArrowUpRight size={17} />
          </button>
        </div>
      </div>

      {/* Graphique et alertes */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <SalesChart />
        </div>

        <StockAlerts />
      </div>

      {/* Tableau des ventes */}
      <RecentSales />
    </div>
  );
}
