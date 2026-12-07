import { useMemo, useState } from "react";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  CircleDollarSign,
  Plus,
  Search,
  ArrowDownLeft,
  ArrowUpRight,
//   CalendarDays,
//   Filter,
  X,
  Pencil,
  Trash2,
  Receipt,
  HandCoins,
  Building2,
//   ShoppingCart,
//   Banknote,
} from "lucide-react";

type TransactionType = "Recette" | "Dépense";

type Transaction = {
  id: number;
  reference: string;
  label: string;
  category: string;
  type: TransactionType;
  amount: number;
  date: string;
  paymentMethod: string;
  description: string;
};

const initialTransactions: Transaction[] = [
  {
    id: 1,
    reference: "TRX-2026-001",
    label: "Ventes boutique Akwa",
    category: "Ventes",
    type: "Recette",
    amount: 485000,
    date: "2026-12-07",
    paymentMethod: "Espèces",
    description: "Recettes journalières de la boutique Akwa",
  },
  {
    id: 2,
    reference: "TRX-2026-002",
    label: "Achat de marchandises",
    category: "Approvisionnement",
    type: "Dépense",
    amount: 275000,
    date: "2026-12-07",
    paymentMethod: "Virement",
    description: "Réapprovisionnement du stock",
  },
  {
    id: 3,
    reference: "TRX-2026-003",
    label: "Ventes boutique Bonamoussadi",
    category: "Ventes",
    type: "Recette",
    amount: 325000,
    date: "2026-12-06",
    paymentMethod: "Orange Money",
    description: "Recettes de la journée",
  },
  {
    id: 4,
    reference: "TRX-2026-004",
    label: "Facture d'électricité",
    category: "Électricité",
    type: "Dépense",
    amount: 65000,
    date: "2026-12-06",
    paymentMethod: "Espèces",
    description: "Facture mensuelle du magasin",
  },
  {
    id: 5,
    reference: "TRX-2026-005",
    label: "Ventes boutique Bépanda",
    category: "Ventes",
    type: "Recette",
    amount: 215000,
    date: "2026-12-05",
    paymentMethod: "MTN MoMo",
    description: "Recettes journalières",
  },
  {
    id: 6,
    reference: "TRX-2026-006",
    label: "Transport marchandises",
    category: "Transport",
    type: "Dépense",
    amount: 35000,
    date: "2026-12-05",
    paymentMethod: "Espèces",
    description: "Transport des marchandises",
  },
  {
    id: 7,
    reference: "TRX-2026-007",
    label: "Ventes boutique Akwa",
    category: "Ventes",
    type: "Recette",
    amount: 390000,
    date: "2026-12-04",
    paymentMethod: "Espèces",
    description: "Recettes journalières",
  },
  {
    id: 8,
    reference: "TRX-2026-008",
    label: "Loyer du magasin",
    category: "Loyer",
    type: "Dépense",
    amount: 150000,
    date: "2026-12-03",
    paymentMethod: "Virement",
    description: "Loyer mensuel",
  },
];

const expenseCategories = [
  "Approvisionnement",
  "Transport",
  "Loyer",
  "Électricité",
  "Salaires",
  "Entretien",
  "Autres",
];

const formatMoney = (amount: number) =>
  new Intl.NumberFormat("fr-FR").format(amount) + " FCFA";

export default function Finances() {
  const [transactions, setTransactions] =
    useState<Transaction[]>(initialTransactions);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("Toutes");
  const [periodFilter, setPeriodFilter] = useState("Toutes");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState({
    label: "",
    category: "Ventes",
    type: "Recette" as TransactionType,
    amount: "",
    date: new Date().toISOString().slice(0, 10),
    paymentMethod: "Espèces",
    description: "",
  });

  const totals = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === "Recette")
      .reduce((sum, t) => sum + t.amount, 0);

    const expenses = transactions
      .filter((t) => t.type === "Dépense")
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      income,
      expenses,
      balance: income - expenses,
    };
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const matchesSearch =
        transaction.label.toLowerCase().includes(search.toLowerCase()) ||
        transaction.reference.toLowerCase().includes(search.toLowerCase()) ||
        transaction.category.toLowerCase().includes(search.toLowerCase());

      const matchesType =
        typeFilter === "Toutes" || transaction.type === typeFilter;

      const transactionDate = new Date(transaction.date + "T00:00:00");
      const today = new Date();
      const currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);

      let matchesPeriod = true;

      if (periodFilter === "Aujourd'hui") {
        matchesPeriod = transaction.date === today.toISOString().slice(0, 10);
      } else if (periodFilter === "Ce mois") {
        matchesPeriod = transactionDate >= currentMonth;
      } else if (periodFilter === "Cette année") {
        matchesPeriod = transactionDate.getFullYear() === today.getFullYear();
      }

      return matchesSearch && matchesType && matchesPeriod;
    });
  }, [transactions, search, typeFilter, periodFilter]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm({
      label: "",
      category: "Ventes",
      type: "Recette",
      amount: "",
      date: new Date().toISOString().slice(0, 10),
      paymentMethod: "Espèces",
      description: "",
    });
    setShowModal(true);
  };

  const openEditModal = (transaction: Transaction) => {
    setEditingId(transaction.id);
    setForm({
      label: transaction.label,
      category: transaction.category,
      type: transaction.type,
      amount: String(transaction.amount),
      date: transaction.date,
      paymentMethod: transaction.paymentMethod,
      description: transaction.description,
    });
    setShowModal(true);
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const amount = Number(form.amount);

    if (!form.label.trim() || !Number.isFinite(amount) || amount <= 0) {
      alert("Veuillez renseigner un libellé et un montant valide.");
      return;
    }

    if (editingId !== null) {
      setTransactions((previous) =>
        previous.map((transaction) =>
          transaction.id === editingId
            ? {
                ...transaction,
                ...form,
                amount,
                label: form.label.trim(),
              }
            : transaction,
        ),
      );
    } else {
      const newTransaction: Transaction = {
        id: Date.now(),
        reference: `TRX-${new Date().getFullYear()}-${String(
          transactions.length + 1,
        ).padStart(3, "0")}`,
        ...form,
        label: form.label.trim(),
        amount,
      };

      setTransactions((previous) => [newTransaction, ...previous]);
    }

    setShowModal(false);
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Voulez-vous vraiment supprimer cette transaction ?")) {
      setTransactions((previous) =>
        previous.filter((transaction) => transaction.id !== id),
      );
    }
  };

  const incomeTransactions = transactions.filter(
    (t) => t.type === "Recette",
  ).length;

  const expenseTransactions = transactions.filter(
    (t) => t.type === "Dépense",
  ).length;

  return (
    <div className="space-y-7">
      {/* En-tête */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#172554]">
            Gestion financière
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Suivez les recettes, dépenses et performances financières de votre
            entreprise.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Nouvelle transaction
        </button>
      </div>

      {/* Cartes financières */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Wallet size={22} />
            </div>
            <span className="text-xs font-medium text-slate-400">
              Toutes périodes
            </span>
          </div>
          <p className="mt-5 text-sm text-slate-500">Total des recettes</p>
          <h2 className="mt-1 text-xl font-bold text-[#172554]">
            {formatMoney(totals.income)}
          </h2>
          <p className="mt-2 text-xs text-emerald-600">
            {incomeTransactions} opérations enregistrées
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-orange-50 p-3 text-orange-500">
              <TrendingDown size={22} />
            </div>
            <span className="text-xs font-medium text-slate-400">
              Toutes périodes
            </span>
          </div>
          <p className="mt-5 text-sm text-slate-500">Total des dépenses</p>
          <h2 className="mt-1 text-xl font-bold text-[#172554]">
            {formatMoney(totals.expenses)}
          </h2>
          <p className="mt-2 text-xs text-orange-600">
            {expenseTransactions} opérations enregistrées
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <TrendingUp size={22} />
            </div>
            <span className="text-xs font-medium text-slate-400">
              Recettes - dépenses
            </span>
          </div>
          <p className="mt-5 text-sm text-slate-500">Solde financier</p>
          <h2 className="mt-1 text-xl font-bold text-emerald-600">
            {formatMoney(totals.balance)}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            Solde calculé sur les opérations
          </p>
        </div>

        <div className="rounded-2xl bg-[#172554] p-5 text-white shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-white/10 p-3 text-white">
              <CircleDollarSign size={22} />
            </div>
            <span className="text-xs text-blue-200">Vue globale</span>
          </div>
          <p className="mt-5 text-sm text-blue-200">Marge sur recettes</p>
          <h2 className="mt-1 text-2xl font-bold">
            {totals.income > 0
              ? ((totals.balance / totals.income) * 100).toFixed(1)
              : "0.0"}
            %
          </h2>
          <p className="mt-2 text-xs text-blue-200">
            Solde rapporté aux recettes
          </p>
        </div>
      </div>

      {/* Résumé complémentaire */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5">
          <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
            <HandCoins size={22} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Créances clients</p>
            <p className="mt-1 text-lg font-bold text-[#172554]">
              1 250 000 FCFA
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Donnée de démonstration
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5">
          <div className="rounded-xl bg-rose-50 p-3 text-rose-600">
            <Building2 size={22} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Dettes fournisseurs</p>
            <p className="mt-1 text-lg font-bold text-[#172554]">
              875 000 FCFA
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Donnée de démonstration
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5">
          <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
            <Receipt size={22} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Transactions enregistrées</p>
            <p className="mt-1 text-lg font-bold text-[#172554]">
              {transactions.length}
            </p>
            <p className="mt-1 text-xs text-slate-400">Recettes et dépenses</p>
          </div>
        </div>
      </div>

      {/* Historique */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-6 xl:flex-row xl:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#172554]">
              Historique des transactions
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Consultez et gérez toutes les opérations financières.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Rechercher..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 sm:w-52"
              />
            </div>

            <select
              value={periodFilter}
              onChange={(e) => setPeriodFilter(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option value="Toutes">Toutes les périodes</option>
              <option value="Aujourd'hui">Aujourd'hui</option>
              <option value="Ce mois">Ce mois</option>
              <option value="Cette année">Cette année</option>
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option value="Toutes">Tous les types</option>
              <option value="Recette">Recettes</option>
              <option value="Dépense">Dépenses</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-6 py-4">Transaction</th>
                <th className="px-6 py-4">Catégorie</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Paiement</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4 text-right">Montant</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredTransactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="transition hover:bg-slate-50/70"
                >
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-[#172554]">
                      {transaction.label}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {transaction.reference}
                    </p>
                  </td>

                  <td className="px-6 py-4">
                    <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                      {transaction.category}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {new Date(
                      transaction.date + "T00:00:00",
                    ).toLocaleDateString("fr-FR")}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {transaction.paymentMethod}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                        transaction.type === "Recette"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-rose-50 text-rose-700"
                      }`}
                    >
                      {transaction.type === "Recette" ? (
                        <ArrowDownLeft size={13} />
                      ) : (
                        <ArrowUpRight size={13} />
                      )}
                      {transaction.type}
                    </span>
                  </td>

                  <td
                    className={`px-6 py-4 text-right text-sm font-bold ${
                      transaction.type === "Recette"
                        ? "text-emerald-600"
                        : "text-rose-600"
                    }`}
                  >
                    {transaction.type === "Recette" ? "+" : "-"}
                    {formatMoney(transaction.amount)}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => openEditModal(transaction)}
                        title="Modifier"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => handleDelete(transaction.id)}
                        title="Supprimer"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredTransactions.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-12 text-center text-sm text-slate-400"
                  >
                    Aucune transaction trouvée.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-slate-100 px-6 py-4 text-sm text-slate-500 sm:flex-row">
          <span>{filteredTransactions.length} transaction(s) affichée(s)</span>
          <span>
            Total affiché :{" "}
            <strong className="text-[#172554]">
              {formatMoney(
                filteredTransactions.reduce(
                  (sum, transaction) =>
                    sum +
                    (transaction.type === "Recette"
                      ? transaction.amount
                      : -transaction.amount),
                  0,
                ),
              )}
            </strong>
          </span>
        </div>
      </div>

      {/* Fenêtre d'ajout et de modification */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
          <div className="my-8 w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-[#172554]">
                  {editingId !== null
                    ? "Modifier la transaction"
                    : "Nouvelle transaction"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Renseignez les informations de l'opération.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5 p-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Type d'opération *
                  </label>
                  <select
                    required
                    value={form.type}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        type: e.target.value as TransactionType,
                        category:
                          e.target.value === "Recette"
                            ? "Ventes"
                            : "Approvisionnement",
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="Recette">Recette</option>
                    <option value="Dépense">Dépense</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Catégorie *
                  </label>
                  <select
                    required
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    {form.type === "Recette" ? (
                      <>
                        <option value="Ventes">Ventes</option>
                        <option value="Autres recettes">Autres recettes</option>
                        <option value="Remboursement">Remboursement</option>
                      </>
                    ) : (
                      expenseCategories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))
                    )}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Libellé *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.label}
                    onChange={(e) =>
                      setForm({ ...form, label: e.target.value })
                    }
                    placeholder="Ex : Paiement fournisseur, vente boutique..."
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Montant (FCFA) *
                  </label>
                  <input
                    required
                    min="1"
                    type="number"
                    value={form.amount}
                    onChange={(e) =>
                      setForm({ ...form, amount: e.target.value })
                    }
                    placeholder="Ex : 150000"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Date *
                  </label>
                  <input
                    required
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Moyen de paiement
                  </label>
                  <select
                    value={form.paymentMethod}
                    onChange={(e) =>
                      setForm({ ...form, paymentMethod: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    <option>Espèces</option>
                    <option>Orange Money</option>
                    <option>MTN MoMo</option>
                    <option>Virement</option>
                    <option>Carte bancaire</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Description
                  </label>
                  <input
                    type="text"
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    placeholder="Informations complémentaires"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Annuler
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  {editingId !== null
                    ? "Enregistrer les modifications"
                    : "Ajouter la transaction"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
