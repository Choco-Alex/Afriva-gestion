import { AlertTriangle, Package } from "lucide-react";

const products = [
  {
    name: "Huile végétale 5L",
    category: "Alimentation",
    quantity: 3,
    limit: 10,
  },
  {
    name: "Riz parfumé 25kg",
    category: "Alimentation",
    quantity: 5,
    limit: 15,
  },
  { name: "Savon liquide 1L", category: "Hygiène", quantity: 2, limit: 12 },
];

export default function StockAlerts() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="font-bold text-slate-800">Alertes de stock</h3>
          <p className="mt-1 text-xs text-slate-400">
            Produits nécessitant un réapprovisionnement
          </p>
        </div>

        <div className="rounded-lg bg-red-50 p-2 text-red-500">
          <AlertTriangle size={19} />
        </div>
      </div>

      <div className="space-y-4">
        {products.map((product) => (
          <div
            key={product.name}
            className="flex items-center gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
              <Package size={20} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-700">
                {product.name}
              </p>
              <p className="text-xs text-slate-400">{product.category}</p>
            </div>

            <div className="text-right">
              <p className="text-sm font-bold text-red-500">
                {product.quantity} unités
              </p>
              <p className="text-[10px] text-slate-400">
                Seuil : {product.limit}
              </p>
            </div>
          </div>
        ))}
      </div>

      <button className="mt-5 w-full rounded-xl bg-blue-50 py-3 text-xs font-semibold text-blue-600 transition hover:bg-blue-100">
        Consulter les stocks
      </button>
    </div>
  );
}
