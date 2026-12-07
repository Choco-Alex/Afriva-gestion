import type { LucideIcon } from "lucide-react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  percentage: string;
  description: string;
  icon: LucideIcon;
  color: string;
  background: string;
  positive?: boolean;
}

export default function StatCard({
  title,
  value,
  percentage,
  description,
  icon: Icon,
  color,
  background,
  positive = true,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-xl"
          style={{ background }}
        >
          <Icon size={23} style={{ color }} />
        </div>

        <span
          className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
            positive
              ? "bg-emerald-50 text-emerald-600"
              : "bg-red-50 text-red-600"
          }`}
        >
          {positive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          {percentage}
        </span>
      </div>

      <div className="mt-5">
        <p className="text-sm font-medium text-slate-500">{title}</p>

        <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-800">
          {value}
          <span className="ml-1 text-xs font-medium text-slate-400">FCFA</span>
        </h3>

        <p className="mt-2 text-xs text-slate-400">{description}</p>
      </div>
    </div>
  );
}
