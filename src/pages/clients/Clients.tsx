import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Users,
  UserCheck,
  UserPlus,
  Wallet,
  X,
  Eye,
  Pencil,
  Trash2,
  Phone,
  Mail,
  MapPin,
  ShoppingBag,
  CreditCard,
//   ArrowUpRight,
  Filter,
  ChevronDown,
  CalendarDays,
  Receipt,
//   Clock,
//   CheckCircle2,
} from "lucide-react";

type ClientCategory = "Particulier" | "Entreprise" | "Revendeur";
type ClientStatus = "Actif" | "Inactif";

type Client = {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  category: ClientCategory;
  status: ClientStatus;
  purchases: number;
  totalSpent: number;
  paid: number;
  debt: number;
  date: string;
};

const initialClients: Client[] = [
  {
    id: "CLT-001",
    name: "Jean Patrick",
    phone: "+237 699 123 456",
    email: "jeanpatrick@email.com",
    address: "Akwa, Douala",
    category: "Revendeur",
    status: "Actif",
    purchases: 18,
    totalSpent: 2450000,
    paid: 2200000,
    debt: 250000,
    date: "12/10/2026",
  },
  {
    id: "CLT-002",
    name: "Marie Claire",
    phone: "+237 677 456 789",
    email: "marieclaire@email.com",
    address: "Bonamoussadi, Douala",
    category: "Particulier",
    status: "Actif",
    purchases: 12,
    totalSpent: 1250000,
    paid: 1250000,
    debt: 0,
    date: "18/10/2026",
  },
  {
    id: "CLT-003",
    name: "ETS Mbarga Distribution",
    phone: "+237 690 222 333",
    email: "contact@mbargadistribution.cm",
    address: "Bépanda, Douala",
    category: "Entreprise",
    status: "Actif",
    purchases: 32,
    totalSpent: 8500000,
    paid: 7200000,
    debt: 1300000,
    date: "25/10/2026",
  },
  {
    id: "CLT-004",
    name: "Sophie Ngo",
    phone: "+237 655 111 222",
    email: "sophie.ngo@email.com",
    address: "Deido, Douala",
    category: "Particulier",
    status: "Actif",
    purchases: 7,
    totalSpent: 680000,
    paid: 680000,
    debt: 0,
    date: "02/11/2026",
  },
  {
    id: "CLT-005",
    name: "André Tchoumi",
    phone: "+237 698 333 444",
    email: "andre.tchoumi@email.com",
    address: "Bonabéri, Douala",
    category: "Revendeur",
    status: "Inactif",
    purchases: 5,
    totalSpent: 950000,
    paid: 750000,
    debt: 200000,
    date: "15/11/2026",
  },
  {
    id: "CLT-006",
    name: "Caroline Muna",
    phone: "+237 676 888 999",
    email: "caroline.muna@email.com",
    address: "Logpom, Douala",
    category: "Particulier",
    status: "Actif",
    purchases: 9,
    totalSpent: 430000,
    paid: 430000,
    debt: 0,
    date: "20/11/2026",
  },
];

const formatFCFA = (value: number) =>
  new Intl.NumberFormat("fr-FR").format(value) + " FCFA";

const categoryStyles: Record<ClientCategory, string> = {
  Particulier: "bg-blue-50 text-blue-700",
  Entreprise: "bg-violet-50 text-violet-700",
  Revendeur: "bg-orange-50 text-orange-700",
};

export default function Clients() {
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Toutes");
  const [statusFilter, setStatusFilter] = useState("Tous");
  const [showForm, setShowForm] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [category, setCategory] = useState<ClientCategory>("Particulier");

  const activeClients = clients.filter(
    (client) => client.status === "Actif",
  ).length;

  const indebtedClients = clients.filter((client) => client.debt > 0).length;

  const totalDebt = clients.reduce((sum, client) => sum + client.debt, 0);

  const totalPurchases = clients.reduce(
    (sum, client) => sum + client.totalSpent,
    0,
  );

  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      const term = search.toLowerCase();

      const matchesSearch =
        client.name.toLowerCase().includes(term) ||
        client.phone.toLowerCase().includes(term) ||
        client.email.toLowerCase().includes(term) ||
        client.id.toLowerCase().includes(term);

      const matchesCategory =
        categoryFilter === "Toutes" || client.category === categoryFilter;

      const matchesStatus =
        statusFilter === "Tous" || client.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [clients, search, categoryFilter, statusFilter]);

  const resetForm = () => {
    setName("");
    setPhone("");
    setEmail("");
    setAddress("");
    setCategory("Particulier");
    setEditingClient(null);
  };

  const openCreateForm = () => {
    resetForm();
    setShowForm(true);
  };

  const openEditForm = (client: Client) => {
    setEditingClient(client);
    setName(client.name);
    setPhone(client.phone);
    setEmail(client.email);
    setAddress(client.address);
    setCategory(client.category);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (editingClient) {
      setClients((previous) =>
        previous.map((client) =>
          client.id === editingClient.id
            ? {
                ...client,
                name,
                phone,
                email,
                address,
                category,
              }
            : client,
        ),
      );
    } else {
      const newClient: Client = {
        id: `CLT-${String(Date.now()).slice(-6)}`,
        name,
        phone,
        email,
        address,
        category,
        status: "Actif",
        purchases: 0,
        totalSpent: 0,
        paid: 0,
        debt: 0,
        date: new Date().toLocaleDateString("fr-FR"),
      };

      setClients((previous) => [newClient, ...previous]);
    }

    setShowForm(false);
    resetForm();
  };

  const toggleStatus = (client: Client) => {
    const newStatus: ClientStatus =
      client.status === "Actif" ? "Inactif" : "Actif";

    setClients((previous) =>
      previous.map((item) =>
        item.id === client.id ? { ...item, status: newStatus } : item,
      ),
    );

    setSelectedClient((previous) =>
      previous?.id === client.id
        ? { ...previous, status: newStatus }
        : previous,
    );
  };

  const deleteClient = (id: string) => {
    setClients((previous) => previous.filter((client) => client.id !== id));
    setDeleteId(null);
    setSelectedClient(null);
  };

  const stats = [
    {
      label: "Total des clients",
      value: clients.length.toString(),
      detail: "Clients enregistrés",
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Clients actifs",
      value: activeClients.toString(),
      detail: "Clients réguliers",
      icon: UserCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Clients endettés",
      value: indebtedClients.toString(),
      detail: "Avec un solde restant",
      icon: Wallet,
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "Nouveaux clients",
      value: clients
        .filter((client) => client.purchases === 0)
        .length.toString(),
      detail: "Sans achat enregistré",
      icon: UserPlus,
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
            <span className="font-medium text-blue-600">Clients</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#172554]">
            Gestion des clients
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Centralisez les informations et suivez les relations avec vos
            clients.
          </p>
        </div>

        <button
          onClick={openCreateForm}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Ajouter un client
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
              Volume total des achats clients
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              {formatFCFA(totalPurchases)}
            </h2>
            <p className="mt-2 text-xs text-blue-200">
              Cumul des achats enregistrés
            </p>
          </div>
          <div className="rounded-xl bg-white/10 p-3">
            <ShoppingBag size={26} />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-amber-100 bg-gradient-to-r from-amber-50 to-orange-50 p-6">
          <div>
            <p className="text-sm font-medium text-amber-700">
              Total des créances clients
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#172554]">
              {formatFCFA(totalDebt)}
            </h2>
            <p className="mt-2 text-xs text-amber-700">
              Montants restant à recouvrer
            </p>
          </div>
          <div className="rounded-xl bg-white p-3 text-amber-600 shadow-sm">
            <Wallet size={26} />
          </div>
        </div>
      </div>

      {/* Liste clients */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center">
          <div>
            <h2 className="font-bold text-[#172554]">Répertoire des clients</h2>
            <p className="mt-1 text-xs text-slate-400">
              Retrouvez les coordonnées et la situation commerciale de vos
              clients.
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
                placeholder="Nom, téléphone, email..."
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
                <option>Particulier</option>
                <option>Entreprise</option>
                <option>Revendeur</option>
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
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4">Client</th>
                <th className="px-5 py-4">Catégorie</th>
                <th className="px-5 py-4">Achats</th>
                <th className="px-5 py-4">Montant acheté</th>
                <th className="px-5 py-4">Dette</th>
                <th className="px-5 py-4">Statut</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredClients.map((client) => (
                <tr key={client.id} className="transition hover:bg-slate-50/80">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-600">
                        {client.name
                          .split(" ")
                          .slice(0, 2)
                          .map((part) => part[0])
                          .join("")
                          .toUpperCase()}
                      </div>

                      <div>
                        <p className="font-semibold text-slate-700">
                          {client.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {client.phone}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${categoryStyles[client.category]}`}
                    >
                      {client.category}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {client.purchases}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-[#172554]">
                    {formatFCFA(client.totalSpent)}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`text-sm font-semibold ${
                        client.debt > 0 ? "text-red-600" : "text-emerald-600"
                      }`}
                    >
                      {formatFCFA(client.debt)}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        client.status === "Actif"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {client.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => setSelectedClient(client)}
                        title="Voir la fiche client"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        onClick={() => openEditForm(client)}
                        title="Modifier"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-amber-50 hover:text-amber-600"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => setDeleteId(client.id)}
                        title="Supprimer"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredClients.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <Users size={36} className="mx-auto text-slate-300" />
                    <p className="mt-3 font-semibold text-slate-600">
                      Aucun client trouvé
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
            {filteredClients.length} client(s) affiché(s) sur {clients.length}
          </span>
          <span>Données de démonstration</span>
        </div>
      </div>

      {/* Formulaire création / modification */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-[#172554]">
                  {editingClient ? "Modifier le client" : "Nouveau client"}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Renseignez les informations du client.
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
                  Nom complet / Raison sociale
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nom du client ou entreprise"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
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

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Adresse email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="exemple@email.com"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400"
                  />
                </div>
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
                  Catégorie du client
                </label>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as ClientCategory)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-400"
                >
                  <option>Particulier</option>
                  <option>Entreprise</option>
                  <option>Revendeur</option>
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
                  {editingClient
                    ? "Enregistrer les modifications"
                    : "Ajouter le client"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Fiche client */}
      {selectedClient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <p className="text-xs font-semibold text-blue-600">
                  {selectedClient.id}
                </p>
                <h2 className="mt-1 text-lg font-bold text-[#172554]">
                  Fiche client
                </h2>
              </div>

              <button
                onClick={() => setSelectedClient(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="flex flex-col items-center gap-3 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 p-6 sm:flex-row">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-xl font-bold text-white">
                  {selectedClient.name
                    .split(" ")
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join("")
                    .toUpperCase()}
                </div>

                <div className="text-center sm:text-left">
                  <h3 className="text-xl font-bold text-[#172554]">
                    {selectedClient.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {selectedClient.category} · {selectedClient.id}
                  </p>
                  <span
                    className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                      selectedClient.status === "Actif"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {selectedClient.status}
                  </span>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-100 p-4">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Phone size={15} /> Téléphone
                  </div>
                  <p className="mt-2 text-sm font-semibold text-slate-700">
                    {selectedClient.phone}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-100 p-4">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Mail size={15} /> Email
                  </div>
                  <p className="mt-2 break-all text-sm font-semibold text-slate-700">
                    {selectedClient.email || "Non renseigné"}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-100 p-4 sm:col-span-2">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <MapPin size={15} /> Adresse
                  </div>
                  <p className="mt-2 text-sm font-semibold text-slate-700">
                    {selectedClient.address}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                <div className="rounded-xl bg-slate-50 p-4">
                  <ShoppingBag size={19} className="text-blue-600" />
                  <p className="mt-3 text-xl font-bold text-[#172554]">
                    {selectedClient.purchases}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">Achats</p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <Receipt size={19} className="text-violet-600" />
                  <p className="mt-3 text-lg font-bold text-[#172554]">
                    {formatFCFA(selectedClient.totalSpent)}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">Total achats</p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <CreditCard size={19} className="text-emerald-600" />
                  <p className="mt-3 text-lg font-bold text-emerald-600">
                    {formatFCFA(selectedClient.paid)}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">Payé</p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <Wallet size={19} className="text-orange-600" />
                  <p className="mt-3 text-lg font-bold text-orange-600">
                    {formatFCFA(selectedClient.debt)}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">Dette</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <CalendarDays size={15} />
                Client enregistré le {selectedClient.date}
              </div>

              <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-between">
                <button
                  onClick={() => toggleStatus(selectedClient)}
                  className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  {selectedClient.status === "Actif"
                    ? "Désactiver ce client"
                    : "Réactiver ce client"}
                </button>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={() => {
                      openEditForm(selectedClient);
                      setSelectedClient(null);
                    }}
                    className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    Modifier la fiche
                  </button>

                  <button
                    onClick={() => setSelectedClient(null)}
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
              Supprimer ce client ?
            </h3>

            <p className="mt-2 text-center text-sm text-slate-500">
              Cette action supprimera le client de la liste de démonstration.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600"
              >
                Annuler
              </button>

              <button
                onClick={() => deleteClient(deleteId)}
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
