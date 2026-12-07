import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Truck,
//   Users,
  UserCheck,
  Wallet,
  X,
  Eye,
  Pencil,
  Trash2,
  Phone,
  Mail,
  MapPin,
  Package,
  CreditCard,
  Filter,
  ChevronDown,
  CalendarDays,
  Receipt,
  Building2,
} from "lucide-react";

type SupplierCategory = "Grossiste" | "Distributeur" | "Fabricant" | "Autre";
type SupplierStatus = "Actif" | "Inactif";

type Supplier = {
  id: string;
  name: string;
  contact: string;
  phone: string;
  email: string;
  address: string;
  category: SupplierCategory;
  status: SupplierStatus;
  deliveries: number;
  totalPurchases: number;
  paid: number;
  debt: number;
  date: string;
};

const initialSuppliers: Supplier[] = [
  {
    id: "FRN-001",
    name: "SABC Distribution",
    contact: "Michel Tchana",
    phone: "+237 699 111 222",
    email: "commercial@sabc.cm",
    address: "Bonabéri, Douala",
    category: "Distributeur",
    status: "Actif",
    deliveries: 24,
    totalPurchases: 8500000,
    paid: 7500000,
    debt: 1000000,
    date: "05/09/2026",
  },
  {
    id: "FRN-002",
    name: "ETS Nguemo & Fils",
    contact: "Paul Nguemo",
    phone: "+237 677 222 333",
    email: "nguemo@email.com",
    address: "Marché Mboppi, Douala",
    category: "Grossiste",
    status: "Actif",
    deliveries: 18,
    totalPurchases: 6200000,
    paid: 6200000,
    debt: 0,
    date: "12/09/2026",
  },
  {
    id: "FRN-003",
    name: "Africa Food Supply",
    contact: "Sandrine Mballa",
    phone: "+237 690 333 444",
    email: "contact@africafood.cm",
    address: "Akwa, Douala",
    category: "Grossiste",
    status: "Actif",
    deliveries: 15,
    totalPurchases: 4800000,
    paid: 3500000,
    debt: 1300000,
    date: "20/09/2026",
  },
  {
    id: "FRN-004",
    name: "Cameroun Packaging",
    contact: "Alain Fopa",
    phone: "+237 655 444 555",
    email: "info@packaging.cm",
    address: "Bassa, Douala",
    category: "Fabricant",
    status: "Actif",
    deliveries: 9,
    totalPurchases: 2150000,
    paid: 2150000,
    debt: 0,
    date: "01/10/2026",
  },
  {
    id: "FRN-005",
    name: "ETS Biloa Commerce",
    contact: "François Biloa",
    phone: "+237 698 555 666",
    email: "biloa@email.com",
    address: "Deido, Douala",
    category: "Autre",
    status: "Inactif",
    deliveries: 4,
    totalPurchases: 950000,
    paid: 700000,
    debt: 250000,
    date: "15/10/2026",
  },
];

const formatFCFA = (value: number) =>
  new Intl.NumberFormat("fr-FR").format(value) + " FCFA";

const categoryStyles: Record<SupplierCategory, string> = {
  Grossiste: "bg-blue-50 text-blue-700",
  Distributeur: "bg-violet-50 text-violet-700",
  Fabricant: "bg-orange-50 text-orange-700",
  Autre: "bg-slate-100 text-slate-600",
};

export default function Fournisseurs() {
  const [suppliers, setSuppliers] = useState<Supplier[]>(initialSuppliers);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Toutes");
  const [statusFilter, setStatusFilter] = useState("Tous");

  const [showForm, setShowForm] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(
    null,
  );
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [category, setCategory] = useState<SupplierCategory>("Grossiste");

  const activeSuppliers = suppliers.filter(
    (supplier) => supplier.status === "Actif",
  ).length;

  const indebtedSuppliers = suppliers.filter(
    (supplier) => supplier.debt > 0,
  ).length;

  const totalDebt = suppliers.reduce((sum, supplier) => sum + supplier.debt, 0);

  const totalPurchases = suppliers.reduce(
    (sum, supplier) => sum + supplier.totalPurchases,
    0,
  );

  const filteredSuppliers = useMemo(() => {
    return suppliers.filter((supplier) => {
      const term = search.toLowerCase();

      const matchesSearch =
        supplier.name.toLowerCase().includes(term) ||
        supplier.contact.toLowerCase().includes(term) ||
        supplier.phone.toLowerCase().includes(term) ||
        supplier.email.toLowerCase().includes(term) ||
        supplier.id.toLowerCase().includes(term);

      const matchesCategory =
        categoryFilter === "Toutes" || supplier.category === categoryFilter;

      const matchesStatus =
        statusFilter === "Tous" || supplier.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [suppliers, search, categoryFilter, statusFilter]);

  const resetForm = () => {
    setName("");
    setContact("");
    setPhone("");
    setEmail("");
    setAddress("");
    setCategory("Grossiste");
    setEditingSupplier(null);
  };

  const openCreateForm = () => {
    resetForm();
    setShowForm(true);
  };

  const openEditForm = (supplier: Supplier) => {
    setEditingSupplier(supplier);
    setName(supplier.name);
    setContact(supplier.contact);
    setPhone(supplier.phone);
    setEmail(supplier.email);
    setAddress(supplier.address);
    setCategory(supplier.category);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (editingSupplier) {
      setSuppliers((previous) =>
        previous.map((supplier) =>
          supplier.id === editingSupplier.id
            ? {
                ...supplier,
                name,
                contact,
                phone,
                email,
                address,
                category,
              }
            : supplier,
        ),
      );
    } else {
      const newSupplier: Supplier = {
        id: `FRN-${String(Date.now()).slice(-6)}`,
        name,
        contact,
        phone,
        email,
        address,
        category,
        status: "Actif",
        deliveries: 0,
        totalPurchases: 0,
        paid: 0,
        debt: 0,
        date: new Date().toLocaleDateString("fr-FR"),
      };

      setSuppliers((previous) => [newSupplier, ...previous]);
    }

    setShowForm(false);
    resetForm();
  };

  const toggleStatus = (supplier: Supplier) => {
    const newStatus: SupplierStatus =
      supplier.status === "Actif" ? "Inactif" : "Actif";

    setSuppliers((previous) =>
      previous.map((item) =>
        item.id === supplier.id ? { ...item, status: newStatus } : item,
      ),
    );

    setSelectedSupplier((previous) =>
      previous?.id === supplier.id
        ? { ...previous, status: newStatus }
        : previous,
    );
  };

  const deleteSupplier = (id: string) => {
    setSuppliers((previous) =>
      previous.filter((supplier) => supplier.id !== id),
    );
    setDeleteId(null);
    setSelectedSupplier(null);
  };

  const stats = [
    {
      label: "Total fournisseurs",
      value: suppliers.length.toString(),
      detail: "Fournisseurs enregistrés",
      icon: Truck,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Fournisseurs actifs",
      value: activeSuppliers.toString(),
      detail: "Partenaires actifs",
      icon: UserCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Avec des dettes",
      value: indebtedSuppliers.toString(),
      detail: "Soldes à régler",
      icon: Wallet,
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "Livraisons reçues",
      value: suppliers
        .reduce((sum, item) => sum + item.deliveries, 0)
        .toString(),
      detail: "Cumul des livraisons",
      icon: Package,
      color: "bg-violet-50 text-violet-600",
    },
  ];

  return (
    <div className="space-y-7">
      {/* En-tête */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-400">
            <span>Gestion commerciale</span>
            <span>/</span>
            <span className="font-medium text-blue-600">Fournisseurs</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#172554]">
            Gestion des fournisseurs
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Gérez vos partenaires commerciaux et suivez vos approvisionnements.
          </p>
        </div>

        <button
          onClick={openCreateForm}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Ajouter un fournisseur
        </button>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {stat.label}
                  </p>
                  <h3 className="mt-3 text-3xl font-bold text-[#172554]">
                    {stat.value}
                  </h3>
                  <p className="mt-2 text-xs text-slate-400">{stat.detail}</p>
                </div>

                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Résumé financier */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#172554] to-[#1E40AF] p-6 text-white shadow-lg">
          <div>
            <p className="text-sm text-blue-100">
              Total des achats fournisseurs
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              {formatFCFA(totalPurchases)}
            </h2>
            <p className="mt-2 text-xs text-blue-200">
              Cumul des approvisionnements enregistrés
            </p>
          </div>

          <div className="rounded-xl bg-white/10 p-3">
            <Package size={26} />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-amber-100 bg-gradient-to-r from-amber-50 to-orange-50 p-6">
          <div>
            <p className="text-sm font-medium text-amber-700">
              Dettes fournisseurs
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#172554]">
              {formatFCFA(totalDebt)}
            </h2>
            <p className="mt-2 text-xs text-amber-700">
              Montants restant à régler
            </p>
          </div>

          <div className="rounded-xl bg-white p-3 text-amber-600 shadow-sm">
            <Wallet size={26} />
          </div>
        </div>
      </div>

      {/* Répertoire */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center">
          <div>
            <h2 className="font-bold text-[#172554]">
              Répertoire des fournisseurs
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Consultez les coordonnées et les données commerciales de vos
              partenaires.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Nom, contact, téléphone..."
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-50 sm:w-64"
              />
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-9 text-sm text-slate-600 outline-none focus:border-blue-400 sm:w-44"
              >
                <option value="Toutes">Toutes catégories</option>
                <option>Grossiste</option>
                <option>Distributeur</option>
                <option>Fabricant</option>
                <option>Autre</option>
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>

            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-2.5 pr-9 text-sm text-slate-600 outline-none focus:border-blue-400 sm:w-36"
              >
                <option value="Tous">Tous statuts</option>
                <option>Actif</option>
                <option>Inactif</option>
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4">Fournisseur</th>
                <th className="px-5 py-4">Catégorie</th>
                <th className="px-5 py-4">Livraisons</th>
                <th className="px-5 py-4">Achats cumulés</th>
                <th className="px-5 py-4">Dette</th>
                <th className="px-5 py-4">Statut</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredSuppliers.map((supplier) => (
                <tr
                  key={supplier.id}
                  className="transition hover:bg-slate-50/80"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Building2 size={19} />
                      </div>

                      <div>
                        <p className="font-semibold text-slate-700">
                          {supplier.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {supplier.contact} · {supplier.phone}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${categoryStyles[supplier.category]}`}
                    >
                      {supplier.category}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {supplier.deliveries}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-[#172554]">
                    {formatFCFA(supplier.totalPurchases)}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`text-sm font-semibold ${
                        supplier.debt > 0 ? "text-red-600" : "text-emerald-600"
                      }`}
                    >
                      {formatFCFA(supplier.debt)}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        supplier.status === "Actif"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {supplier.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => setSelectedSupplier(supplier)}
                        title="Voir la fiche fournisseur"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        onClick={() => openEditForm(supplier)}
                        title="Modifier"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-amber-50 hover:text-amber-600"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => setDeleteId(supplier.id)}
                        title="Supprimer"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredSuppliers.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <Truck size={36} className="mx-auto text-slate-300" />
                    <p className="mt-3 font-semibold text-slate-600">
                      Aucun fournisseur trouvé
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Essayez une autre recherche ou un autre filtre.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-400 sm:flex-row">
          <span>
            {filteredSuppliers.length} fournisseur(s) affiché(s) sur{" "}
            {suppliers.length}
          </span>
          <span>Données de démonstration</span>
        </div>
      </div>

      {/* Formulaire */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-[#172554]">
                  {editingSupplier
                    ? "Modifier le fournisseur"
                    : "Nouveau fournisseur"}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Renseignez les informations du partenaire.
                </p>
              </div>

              <button
                onClick={() => {
                  setShowForm(false);
                  resetForm();
                }}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">
                  Nom de l'entreprise / Fournisseur
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nom du fournisseur"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Personne à contacter
                  </label>
                  <input
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Nom du contact"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Téléphone
                  </label>
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+237 6XX XXX XXX"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">
                  Adresse email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contact@entreprise.com"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">
                  Adresse / Localisation
                </label>
                <input
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Quartier, ville..."
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">
                  Catégorie du fournisseur
                </label>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as SupplierCategory)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-400"
                >
                  <option>Grossiste</option>
                  <option>Distributeur</option>
                  <option>Fabricant</option>
                  <option>Autre</option>
                </select>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    resetForm();
                  }}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Annuler
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700"
                >
                  {editingSupplier
                    ? "Enregistrer les modifications"
                    : "Ajouter le fournisseur"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Fiche fournisseur */}
      {selectedSupplier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <p className="text-xs font-semibold text-blue-600">
                  {selectedSupplier.id}
                </p>
                <h2 className="mt-1 text-lg font-bold text-[#172554]">
                  Fiche fournisseur
                </h2>
              </div>

              <button
                onClick={() => setSelectedSupplier(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="flex flex-col items-center gap-3 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 p-6 sm:flex-row">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white">
                  <Building2 size={30} />
                </div>

                <div className="text-center sm:text-left">
                  <h3 className="text-xl font-bold text-[#172554]">
                    {selectedSupplier.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {selectedSupplier.category} · {selectedSupplier.id}
                  </p>
                  <span
                    className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                      selectedSupplier.status === "Actif"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {selectedSupplier.status}
                  </span>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-100 p-4">
                  <p className="text-xs text-slate-400">Personne à contacter</p>
                  <p className="mt-2 text-sm font-semibold text-slate-700">
                    {selectedSupplier.contact}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-100 p-4">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Phone size={15} /> Téléphone
                  </div>
                  <p className="mt-2 text-sm font-semibold text-slate-700">
                    {selectedSupplier.phone}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-100 p-4">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Mail size={15} /> Email
                  </div>
                  <p className="mt-2 break-all text-sm font-semibold text-slate-700">
                    {selectedSupplier.email || "Non renseigné"}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-100 p-4">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <MapPin size={15} /> Adresse
                  </div>
                  <p className="mt-2 text-sm font-semibold text-slate-700">
                    {selectedSupplier.address}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                <div className="rounded-xl bg-slate-50 p-4">
                  <Package size={19} className="text-blue-600" />
                  <p className="mt-3 text-xl font-bold text-[#172554]">
                    {selectedSupplier.deliveries}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">Livraisons</p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <Receipt size={19} className="text-violet-600" />
                  <p className="mt-3 text-lg font-bold text-[#172554]">
                    {formatFCFA(selectedSupplier.totalPurchases)}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">Achats cumulés</p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <CreditCard size={19} className="text-emerald-600" />
                  <p className="mt-3 text-lg font-bold text-emerald-600">
                    {formatFCFA(selectedSupplier.paid)}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">Payé</p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <Wallet size={19} className="text-orange-600" />
                  <p className="mt-3 text-lg font-bold text-orange-600">
                    {formatFCFA(selectedSupplier.debt)}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">Dette</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <CalendarDays size={15} />
                Fournisseur enregistré le {selectedSupplier.date}
              </div>

              <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-between">
                <button
                  onClick={() => toggleStatus(selectedSupplier)}
                  className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  {selectedSupplier.status === "Actif"
                    ? "Désactiver ce fournisseur"
                    : "Réactiver ce fournisseur"}
                </button>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={() => {
                      openEditForm(selectedSupplier);
                      setSelectedSupplier(null);
                    }}
                    className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    Modifier la fiche
                  </button>

                  <button
                    onClick={() => setSelectedSupplier(null)}
                    className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Fermer
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation suppression */}
      {deleteId && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Trash2 size={22} />
            </div>

            <h3 className="mt-4 text-center text-lg font-bold text-[#172554]">
              Supprimer ce fournisseur ?
            </h3>

            <p className="mt-2 text-center text-sm text-slate-500">
              Cette action supprimera le fournisseur de la liste de
              démonstration.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600"
              >
                Annuler
              </button>

              <button
                onClick={() => deleteSupplier(deleteId)}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
