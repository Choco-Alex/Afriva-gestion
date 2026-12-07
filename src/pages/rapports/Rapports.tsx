import { useMemo, useState } from "react";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Wallet,
  ShoppingCart,
  Package,
//   Download,
  CalendarDays,
  Store,
  ArrowUpRight,
  ArrowDownRight,
  FileSpreadsheet,
  FileText,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const salesData = [
  { month: "Jan", ventes: 5200000, depenses: 3100000 },
  { month: "Fév", ventes: 6100000, depenses: 3500000 },
  { month: "Mar", ventes: 5700000, depenses: 3300000 },
  { month: "Avr", ventes: 7200000, depenses: 4100000 },
  { month: "Mai", ventes: 6800000, depenses: 3900000 },
  { month: "Juin", ventes: 8450000, depenses: 4600000 },
  { month: "Juil", ventes: 7900000, depenses: 4400000 },
  { month: "Août", ventes: 9100000, depenses: 4900000 },
  { month: "Sept", ventes: 8600000, depenses: 4700000 },
  { month: "Oct", ventes: 9800000, depenses: 5200000 },
  { month: "Nov", ventes: 10500000, depenses: 5600000 },
  { month: "Déc", ventes: 11200000, depenses: 5900000 },
];

const shopData = [
  { name: "Akwa", ventes: 4250000 },
  { name: "Bonamoussadi", ventes: 2850000 },
  { name: "Bépanda", ventes: 1850000 },
  { name: "Entrepôt", ventes: 950000 },
];

const categoryData = [
  { name: "Électronique", value: 35 },
  { name: "Alimentation", value: 25 },
  { name: "Accessoires", value: 20 },
  { name: "Divers", value: 20 },
];

const COLORS = ["#2563EB", "#F59E0B", "#10B981", "#8B5CF6"];

const topProducts = [
  {
    name: "Téléphone Samsung A15",
    category: "Électronique",
    quantity: 145,
    revenue: 4350000,
  },
  {
    name: "Écouteurs Bluetooth",
    category: "Accessoires",
    quantity: 128,
    revenue: 1280000,
  },
  {
    name: "Chargeur rapide USB-C",
    category: "Accessoires",
    quantity: 112,
    revenue: 896000,
  },
  {
    name: "Riz parfumé 25 kg",
    category: "Alimentation",
    quantity: 86,
    revenue: 2580000,
  },
  {
    name: "Téléviseur Smart 43 pouces",
    category: "Électronique",
    quantity: 42,
    revenue: 5040000,
  },
];

const formatFCFA = (value: number) =>
  new Intl.NumberFormat("fr-FR").format(value) + " FCFA";

const formatCompact = (value: number) => {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)} M`;
  if (value >= 1000) return `${(value / 1000).toFixed(0)} K`;
  return String(value);
};

export default function Rapports() {
  const [period, setPeriod] = useState("Année en cours");
  const [selectedShop, setSelectedShop] = useState("Toutes les boutiques");

  const filteredSales = useMemo(() => {
    if (period === "6 derniers mois") return salesData.slice(-6);
    if (period === "3 derniers mois") return salesData.slice(-3);
    if (period === "Ce mois") return salesData.slice(-1);
    return salesData;
  }, [period]);

  const totalRevenue = filteredSales.reduce(
    (sum, item) => sum + item.ventes,
    0,
  );
  const totalExpenses = filteredSales.reduce(
    (sum, item) => sum + item.depenses,
    0,
  );
  const profit = totalRevenue - totalExpenses;
  const margin = totalRevenue > 0 ? (profit / totalRevenue) * 100 : 0;

  const handleExport = (type: "csv" | "pdf") => {
    if (type === "csv") {
      const rows = [
        ["Mois", "Ventes (FCFA)", "Dépenses (FCFA)", "Résultat (FCFA)"],
        ...filteredSales.map((item) => [
          item.month,
          item.ventes,
          item.depenses,
          item.ventes - item.depenses,
        ]),
      ];

      const csv = rows.map((row) => row.join(";")).join("\n");
      const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "rapport-tchokos-plus.csv";
      link.click();
      URL.revokeObjectURL(url);
    } else {
      window.print();
    }
  };

  const stats = [
    {
      label: "Chiffre d'affaires",
      value: formatFCFA(totalRevenue),
      evolution: "+12,8 %",
      positive: true,
      icon: Wallet,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Dépenses totales",
      value: formatFCFA(totalExpenses),
      evolution: "+5,2 %",
      positive: false,
      icon: TrendingDown,
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "Résultat brut",
      value: formatFCFA(profit),
      evolution: "+18,4 %",
      positive: true,
      icon: TrendingUp,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Marge commerciale",
      value: `${margin.toFixed(1).replace(".", ",")} %`,
      evolution: "+2,1 pts",
      positive: true,
      icon: BarChart3,
      color: "bg-violet-50 text-violet-600",
    },
  ];

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#172554]">
            Rapports & Analyses
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Analysez les performances commerciales et financières de votre
            entreprise.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => handleExport("csv")}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            <FileSpreadsheet size={17} />
            Exporter CSV
          </button>
          <button
            onClick={() => handleExport("pdf")}
            className="flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <FileText size={17} />
            Imprimer / PDF
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        <strong>Mode démonstration :</strong> les chiffres et graphiques de
        cette page sont fictifs et indépendants des autres modules.
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
          <CalendarDays size={18} className="text-blue-600" />
          Période :
        </div>

        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
        >
          <option>Année en cours</option>
          <option>6 derniers mois</option>
          <option>3 derniers mois</option>
          <option>Ce mois</option>
        </select>

        <div className="ml-0 flex items-center gap-2 text-sm font-semibold text-slate-600 sm:ml-4">
          <Store size={18} className="text-blue-600" />
          Boutique :
        </div>

        <select
          value={selectedShop}
          onChange={(e) => setSelectedShop(e.target.value)}
          className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
        >
          <option>Toutes les boutiques</option>
          <option>Akwa</option>
          <option>Bonamoussadi</option>
          <option>Bépanda</option>
          <option>Entrepôt</option>
        </select>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const EvolutionIcon = stat.positive ? ArrowUpRight : ArrowDownRight;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{stat.label}</p>
                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={21} />
                </div>
              </div>
              <p className="mt-4 text-xl font-bold text-[#172554]">
                {stat.value}
              </p>
              <div className="mt-3 flex items-center gap-1 text-xs">
                <EvolutionIcon
                  size={15}
                  className={
                    stat.positive ? "text-emerald-600" : "text-amber-600"
                  }
                />
                <span
                  className={
                    stat.positive ? "text-emerald-600" : "text-amber-600"
                  }
                >
                  {stat.evolution}
                </span>
                <span className="text-slate-400">vs période précédente</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="mb-6">
            <h2 className="font-bold text-[#172554]">
              Évolution des ventes et dépenses
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Comparaison des performances sur la période sélectionnée
            </p>
          </div>

          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={filteredSales}>
                <defs>
                  <linearGradient
                    id="salesGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient
                    id="expensesGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E2E8F0"
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94A3B8", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94A3B8", fontSize: 11 }}
                  tickFormatter={formatCompact}
                />
                <Tooltip
                  formatter={(value) => formatFCFA(Number(value))}
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid #E2E8F0",
                    fontSize: 12,
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="ventes"
                  name="Ventes"
                  stroke="#2563EB"
                  strokeWidth={3}
                  fill="url(#salesGradient)"
                />
                <Area
                  type="monotone"
                  dataKey="depenses"
                  name="Dépenses"
                  stroke="#F59E0B"
                  strokeWidth={3}
                  fill="url(#expensesGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-[#172554]">Répartition des ventes</h2>
          <p className="mt-1 text-sm text-slate-500">
            Par catégorie de produits
          </p>

          <div className="mt-4 h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            {categoryData.map((category, index) => (
              <div
                key={category.name}
                className="flex items-center justify-between text-sm"
              >
                <div className="flex items-center gap-2 text-slate-600">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: COLORS[index] }}
                  />
                  {category.name}
                </div>
                <span className="font-semibold text-[#172554]">
                  {category.value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-5">
            <h2 className="font-bold text-[#172554]">
              Performance par boutique
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Chiffre d'affaires par point de vente
            </p>
          </div>

          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={shopData}
                layout="vertical"
                margin={{ left: 10, right: 20 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="#E2E8F0"
                />
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  width={105}
                  tick={{ fill: "#64748B", fontSize: 12 }}
                />
                <Tooltip formatter={(value) => formatFCFA(Number(value))} />
                <Bar
                  dataKey="ventes"
                  name="Ventes"
                  fill="#2563EB"
                  radius={[0, 7, 7, 0]}
                  barSize={24}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-[#172554]">
                Produits les plus vendus
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Classement par quantité vendue
              </p>
            </div>
            <Package size={21} className="text-blue-600" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[400px] text-left">
              <thead>
                <tr className="border-b border-slate-100 text-xs uppercase text-slate-400">
                  <th className="py-3 font-semibold">Produit</th>
                  <th className="py-3 font-semibold">Quantité</th>
                  <th className="py-3 text-right font-semibold">CA</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product, index) => (
                  <tr key={product.name} className="border-b border-slate-50">
                    <td className="py-3 pr-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-700">
                          {index + 1}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#172554]">
                            {product.name}
                          </p>
                          <p className="text-xs text-slate-400">
                            {product.category}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 text-sm text-slate-600">
                      {product.quantity}
                    </td>
                    <td className="py-3 text-right text-sm font-semibold text-[#172554]">
                      {formatCompact(product.revenue)} FCFA
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <ShoppingCart size={21} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Nombre de ventes</p>
              <p className="text-xl font-bold text-[#172554]">1 284</p>
            </div>
          </div>
          <p className="mt-3 text-xs text-emerald-600">
            +15,2 % par rapport à la période précédente
          </p>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <TrendingUp size={21} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Panier moyen</p>
              <p className="text-xl font-bold text-[#172554]">65 810 FCFA</p>
            </div>
          </div>
          <p className="mt-3 text-xs text-emerald-600">
            +4,8 % par rapport à la période précédente
          </p>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
              <Package size={21} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Alertes de stock</p>
              <p className="text-xl font-bold text-[#172554]">12</p>
            </div>
          </div>
          <p className="mt-3 text-xs text-amber-600">
            Produits nécessitant une attention
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
            <BarChart3 size={22} />
          </div>
          <div>
            <h2 className="font-bold text-[#172554]">Résumé de la période</h2>
            <p className="text-sm text-slate-500">
              {period} · {selectedShop}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Total des ventes</p>
            <p className="mt-2 text-lg font-bold text-[#172554]">
              {formatFCFA(totalRevenue)}
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Total des dépenses</p>
            <p className="mt-2 text-lg font-bold text-[#172554]">
              {formatFCFA(totalExpenses)}
            </p>
          </div>
          <div className="rounded-xl bg-emerald-50 p-4">
            <p className="text-sm text-emerald-700">Résultat brut</p>
            <p className="mt-2 text-lg font-bold text-emerald-700">
              {formatFCFA(profit)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
