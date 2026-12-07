import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const salesData = [
  { day: "Lun", sales: 450000, expenses: 210000 },
  { day: "Mar", sales: 620000, expenses: 280000 },
  { day: "Mer", sales: 520000, expenses: 250000 },
  { day: "Jeu", sales: 780000, expenses: 340000 },
  { day: "Ven", sales: 650000, expenses: 300000 },
  { day: "Sam", sales: 950000, expenses: 420000 },
  { day: "Dim", sales: 820000, expenses: 370000 },
];

export default function SalesChart() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-slate-800">Évolution des ventes</h3>
          <p className="mt-1 text-xs text-slate-400">
            Suivi des performances commerciales
          </p>
        </div>

        <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 outline-none">
          <option>Cette semaine</option>
          <option>Ce mois</option>
          <option>Cette année</option>
        </select>
      </div>

      <div className="mb-5 flex gap-5">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
          Ventes
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="h-2.5 w-2.5 rounded-full bg-orange-400" />
          Dépenses
        </div>
      </div>

      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={salesData}>
            <defs>
              <linearGradient id="salesColor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#E2E8F0"
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94A3B8", fontSize: 12 }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94A3B8", fontSize: 11 }}
              tickFormatter={(value) => `${value / 1000}k`}
              width={55}
            />

            <Tooltip
              formatter={(value) =>
                `${Number(value).toLocaleString("fr-FR")} FCFA`
              }
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #E2E8F0",
                fontSize: "12px",
              }}
            />

            <Area
              type="monotone"
              dataKey="sales"
              name="Ventes"
              stroke="#2563EB"
              strokeWidth={3}
              fill="url(#salesColor)"
            />

            <Area
              type="monotone"
              dataKey="expenses"
              name="Dépenses"
              stroke="#F59E0B"
              strokeWidth={2}
              fill="none"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
