import { Eye } from "lucide-react";

const sales = [
  {
    id: "VNT-00124",
    client: "Jean Patrick",
    date: "07 Déc. 2026",
    amount: "185 000",
    status: "Payée",
  },
  {
    id: "VNT-00123",
    client: "Marie Claire",
    date: "07 Déc. 2026",
    amount: "92 500",
    status: "En attente",
  },
  {
    id: "VNT-00122",
    client: "Paul Eric",
    date: "06 Déc. 2026",
    amount: "245 000",
    status: "Payée",
  },
  {
    id: "VNT-00121",
    client: "Sarah Nadège",
    date: "06 Déc. 2026",
    amount: "67 000",
    status: "Payée",
  },
];

export default function RecentSales() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 p-5">
        <div>
          <h3 className="font-bold text-slate-800">Ventes récentes</h3>
          <p className="mt-1 text-xs text-slate-400">
            Les dernières transactions enregistrées
          </p>
        </div>

        <button className="text-xs font-semibold text-blue-600 hover:text-blue-800">
          Voir tout
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-400">
            <tr>
              <th className="px-5 py-4">Référence</th>
              <th className="px-5 py-4">Client</th>
              <th className="px-5 py-4">Date</th>
              <th className="px-5 py-4">Montant</th>
              <th className="px-5 py-4">Statut</th>
              <th className="px-5 py-4">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {sales.map((sale) => (
              <tr key={sale.id} className="text-sm hover:bg-slate-50">
                <td className="whitespace-nowrap px-5 py-4 font-semibold text-blue-600">
                  {sale.id}
                </td>

                <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-700">
                  {sale.client}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-slate-400">
                  {sale.date}
                </td>

                <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-700">
                  {sale.amount} F
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      sale.status === "Payée"
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-amber-50 text-amber-600"
                    }`}
                  >
                    {sale.status}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <button className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600">
                    <Eye size={17} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
