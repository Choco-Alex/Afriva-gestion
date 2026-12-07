import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  ShoppingBag,
  Clock,
  PackageCheck,
//   Truck,
  CheckCircle2,
  X,
  Eye,
  Pencil,
  Trash2,
  User,
//   CalendarDays,
  MapPin,
//   Phone,
  Banknote,
  Filter,
  ChevronDown,
  ArrowUpRight,
  ClipboardList,
} from "lucide-react";

type OrderStatus =
  | "En attente"
  | "En préparation"
  | "Prête"
  | "En livraison"
  | "Livrée"
  | "Annulée";

type Order = {
  id: string;
  customer: string;
  phone: string;
  date: string;
  deliveryDate: string;
  items: number;
  total: number;
  paid: number;
  status: OrderStatus;
  payment: "Payé" | "Partiel" | "Non payé";
  address: string;
  products: { name: string; quantity: number; price: number }[];
};

const initialOrders: Order[] = [
  {
    id: "CMD-00128",
    customer: "Jean Patrick",
    phone: "+237 699 123 456",
    date: "07/12/2026",
    deliveryDate: "08/12/2026",
    items: 4,
    total: 285000,
    paid: 285000,
    status: "Livrée",
    payment: "Payé",
    address: "Akwa, Douala",
    products: [
      { name: "Riz parfumé 25 kg", quantity: 2, price: 45000 },
      { name: "Huile végétale 5 L", quantity: 3, price: 12000 },
      { name: "Sucre blanc 1 kg", quantity: 5, price: 1500 },
    ],
  },
  {
    id: "CMD-00127",
    customer: "Marie Claire",
    phone: "+237 677 456 789",
    date: "07/12/2026",
    deliveryDate: "09/12/2026",
    items: 3,
    total: 450000,
    paid: 200000,
    status: "En préparation",
    payment: "Partiel",
    address: "Bonamoussadi, Douala",
    products: [
      { name: "Lait en poudre", quantity: 10, price: 15000 },
      { name: "Huile végétale 5 L", quantity: 15, price: 20000 },
    ],
  },
  {
    id: "CMD-00126",
    customer: "Paul Mbarga",
    phone: "+237 690 222 333",
    date: "06/12/2026",
    deliveryDate: "08/12/2026",
    items: 2,
    total: 125000,
    paid: 0,
    status: "En attente",
    payment: "Non payé",
    address: "Bépanda, Douala",
    products: [
      { name: "Riz parfumé 25 kg", quantity: 2, price: 45000 },
      { name: "Détergent", quantity: 5, price: 7000 },
    ],
  },
  {
    id: "CMD-00125",
    customer: "Sophie Ngo",
    phone: "+237 655 111 222",
    date: "06/12/2026",
    deliveryDate: "07/12/2026",
    items: 5,
    total: 320000,
    paid: 320000,
    status: "Prête",
    payment: "Payé",
    address: "Deido, Douala",
    products: [
      { name: "Huile de palme", quantity: 10, price: 10000 },
      { name: "Savon liquide 1 L", quantity: 20, price: 6000 },
    ],
  },
  {
    id: "CMD-00124",
    customer: "André Tchoumi",
    phone: "+237 698 333 444",
    date: "05/12/2026",
    deliveryDate: "06/12/2026",
    items: 2,
    total: 180000,
    paid: 100000,
    status: "En livraison",
    payment: "Partiel",
    address: "Bonabéri, Douala",
    products: [{ name: "Riz parfumé 25 kg", quantity: 4, price: 45000 }],
  },
];

const formatFCFA = (value: number) =>
  new Intl.NumberFormat("fr-FR").format(value) + " FCFA";

const statusStyles: Record<OrderStatus, string> = {
  "En attente": "bg-amber-50 text-amber-700",
  "En préparation": "bg-blue-50 text-blue-700",
  Prête: "bg-violet-50 text-violet-700",
  "En livraison": "bg-orange-50 text-orange-700",
  Livrée: "bg-emerald-50 text-emerald-700",
  Annulée: "bg-red-50 text-red-700",
};

const paymentStyles = {
  Payé: "bg-emerald-50 text-emerald-700",
  Partiel: "bg-amber-50 text-amber-700",
  "Non payé": "bg-red-50 text-red-700",
};

export default function Commandes() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Toutes");
  const [showCreate, setShowCreate] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [showDelete, setShowDelete] = useState<string | null>(null);

  const [customer, setCustomer] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("2026-12-10");
  const [productName, setProductName] = useState("Riz parfumé 25 kg");
  const [quantity, setQuantity] = useState(1);
  const [unitPrice, setUnitPrice] = useState(45000);
  const [paid, setPaid] = useState(0);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(search.toLowerCase()) ||
        order.customer.toLowerCase().includes(search.toLowerCase()) ||
        order.phone.includes(search);

      const matchesStatus =
        statusFilter === "Toutes" || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const pendingOrders = orders.filter(
    (order) => order.status === "En attente",
  ).length;
  const preparingOrders = orders.filter(
    (order) => order.status === "En préparation",
  ).length;
  const deliveredOrders = orders.filter(
    (order) => order.status === "Livrée",
  ).length;

  const remaining = Math.max(0, quantity * unitPrice - paid);

  const resetForm = () => {
    setCustomer("");
    setPhone("");
    setAddress("");
    setDeliveryDate("2026-12-10");
    setProductName("Riz parfumé 25 kg");
    setQuantity(1);
    setUnitPrice(45000);
    setPaid(0);
    setEditingOrder(null);
  };

  const openCreateModal = () => {
    resetForm();
    setShowCreate(true);
  };

  const openEditModal = (order: Order) => {
    setEditingOrder(order);
    setCustomer(order.customer);
    setPhone(order.phone);
    setAddress(order.address);
    setDeliveryDate("2026-12-10");
    setProductName(order.products[0]?.name || "Riz parfumé 25 kg");
    setQuantity(order.products[0]?.quantity || 1);
    setUnitPrice(order.products[0]?.price || 45000);
    setPaid(order.paid);
    setShowCreate(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const total = quantity * unitPrice;
    const status: OrderStatus = "En attente";
    const payment: Order["payment"] =
      paid >= total ? "Payé" : paid > 0 ? "Partiel" : "Non payé";

    const newOrder: Order = {
      id:
        editingOrder?.id ||
        `CMD-${String(129 + orders.length).padStart(5, "0")}`,
      customer,
      phone,
      date: new Date().toLocaleDateString("fr-FR"),
      deliveryDate: new Date(deliveryDate + "T12:00:00").toLocaleDateString(
        "fr-FR",
      ),
      items: 1,
      total,
      paid,
      status: editingOrder?.status || status,
      payment,
      address,
      products: [{ name: productName, quantity, price: unitPrice }],
    };

    if (editingOrder) {
      setOrders((previous) =>
        previous.map((order) =>
          order.id === editingOrder.id ? newOrder : order,
        ),
      );
    } else {
      setOrders((previous) => [newOrder, ...previous]);
    }

    setShowCreate(false);
    resetForm();
  };

  const updateStatus = (id: string, status: OrderStatus) => {
    setOrders((previous) =>
      previous.map((order) => {
        if (order.id !== id) return order;

        return {
          ...order,
          status,
          payment:
            order.paid >= order.total
              ? "Payé"
              : order.paid > 0
                ? "Partiel"
                : "Non payé",
        };
      }),
    );

    setSelectedOrder((previous) =>
      previous?.id === id ? { ...previous, status } : previous,
    );
  };

  const deleteOrder = (id: string) => {
    setOrders((previous) => previous.filter((order) => order.id !== id));
    setShowDelete(null);
    setSelectedOrder(null);
  };

  const addPayment = (order: Order) => {
    const amount = Number(
      window.prompt(
        `Reste à payer : ${formatFCFA(order.total - order.paid)}\nMontant reçu (FCFA) :`,
      ),
    );

    if (!Number.isFinite(amount) || amount <= 0) return;

    const newPaid = Math.min(order.total, order.paid + amount);
    const newPayment = newPaid >= order.total ? "Payé" : "Partiel";

    setOrders((previous) =>
      previous.map((item) =>
        item.id === order.id
          ? { ...item, paid: newPaid, payment: newPayment }
          : item,
      ),
    );

    setSelectedOrder({
      ...order,
      paid: newPaid,
      payment: newPayment,
    });
  };

  const stats = [
    {
      label: "Total des commandes",
      value: orders.length.toString(),
      detail: "Toutes les commandes",
      icon: ShoppingBag,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "En attente",
      value: pendingOrders.toString(),
      detail: "À traiter",
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "En préparation",
      value: preparingOrders.toString(),
      detail: "Commandes en cours",
      icon: PackageCheck,
      color: "bg-violet-50 text-violet-600",
    },
    {
      label: "Commandes livrées",
      value: deliveredOrders.toString(),
      detail: "Livraisons terminées",
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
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
            <span className="font-medium text-blue-600">Commandes</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#172554]">
            Gestion des commandes
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Gérez les commandes, les paiements et les livraisons de vos clients.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Nouvelle commande
        </button>
      </div>

      {/* Indicateurs */}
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
      <div className="flex flex-col justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#172554] to-[#1E40AF] p-6 text-white shadow-lg md:flex-row md:items-center">
        <div>
          <p className="text-sm font-medium text-blue-100">
            Valeur totale des commandes
          </p>
          <h2 className="mt-2 text-3xl font-bold">
            {formatFCFA(totalRevenue)}
          </h2>
          <p className="mt-2 text-xs text-blue-200">
            Montant cumulé des commandes enregistrées
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3">
          <div className="rounded-lg bg-white/15 p-2">
            <ArrowUpRight size={22} />
          </div>
          <div>
            <p className="text-xs text-blue-100">Suivi commercial</p>
            <p className="font-semibold">Activité des commandes</p>
          </div>
        </div>
      </div>

      {/* Tableau */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center">
          <div>
            <h2 className="font-bold text-[#172554]">Liste des commandes</h2>
            <p className="mt-1 text-xs text-slate-400">
              Consultez et gérez toutes les commandes clients.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher une commande..."
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-50 sm:w-64"
              />
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-9 text-sm text-slate-600 outline-none focus:border-blue-400 sm:w-48"
              >
                <option value="Toutes">Tous les statuts</option>
                <option>En attente</option>
                <option>En préparation</option>
                <option>Prête</option>
                <option>En livraison</option>
                <option>Livrée</option>
                <option>Annulée</option>
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4">Commande</th>
                <th className="px-5 py-4">Client</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Montant</th>
                <th className="px-5 py-4">Paiement</th>
                <th className="px-5 py-4">Statut</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="transition hover:bg-slate-50/80">
                  <td className="px-5 py-4">
                    <span className="font-semibold text-blue-600">
                      {order.id}
                    </span>
                    <p className="mt-1 text-xs text-slate-400">
                      {order.items} article(s)
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-slate-700">
                      {order.customer}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{order.phone}</p>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-500">
                    {order.date}
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-bold text-[#172554]">
                      {formatFCFA(order.total)}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Reste : {formatFCFA(order.total - order.paid)}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${paymentStyles[order.payment]}`}
                    >
                      {order.payment}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[order.status]}`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        title="Voir les détails"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={17} />
                      </button>
                      <button
                        onClick={() => openEditModal(order)}
                        title="Modifier"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-amber-50 hover:text-amber-600"
                      >
                        <Pencil size={17} />
                      </button>
                      <button
                        onClick={() => setShowDelete(order.id)}
                        title="Supprimer"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <ClipboardList
                      size={36}
                      className="mx-auto text-slate-300"
                    />
                    <p className="mt-3 font-semibold text-slate-600">
                      Aucune commande trouvée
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
            Affichage de {filteredOrders.length} commande(s) sur {orders.length}
          </span>
          <span>Données de démonstration</span>
        </div>
      </div>

      {/* Modal création / modification */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-[#172554]">
                  {editingOrder ? "Modifier la commande" : "Nouvelle commande"}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Renseignez les informations de la commande.
                </p>
              </div>
              <button
                onClick={() => {
                  setShowCreate(false);
                  resetForm();
                }}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Nom du client
                  </label>
                  <input
                    required
                    value={customer}
                    onChange={(e) => setCustomer(e.target.value)}
                    placeholder="Ex : Jean Patrick"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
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
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">
                  Adresse de livraison
                </label>
                <input
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Quartier, ville..."
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Produit
                  </label>
                  <select
                    value={productName}
                    onChange={(e) => {
                      const value = e.target.value;
                      setProductName(value);
                      const prices: Record<string, number> = {
                        "Riz parfumé 25 kg": 45000,
                        "Huile végétale 5 L": 12000,
                        "Savon liquide 1 L": 6000,
                        "Sucre blanc 1 kg": 1500,
                        "Eau minérale": 500,
                        "Lait en poudre": 15000,
                        Détergent: 7000,
                        "Huile de palme": 10000,
                      };
                      setUnitPrice(prices[value] || 0);
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-400"
                  >
                    <option>Riz parfumé 25 kg</option>
                    <option>Huile végétale 5 L</option>
                    <option>Savon liquide 1 L</option>
                    <option>Sucre blanc 1 kg</option>
                    <option>Eau minérale</option>
                    <option>Lait en poudre</option>
                    <option>Détergent</option>
                    <option>Huile de palme</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Date de livraison souhaitée
                  </label>
                  <input
                    required
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Quantité
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(Math.max(1, Number(e.target.value)))
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Prix unitaire (FCFA)
                  </label>
                  <input
                    required
                    type="number"
                    min="0"
                    value={unitPrice}
                    onChange={(e) =>
                      setUnitPrice(Math.max(0, Number(e.target.value)))
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400"
                  />
                </div>
              </div>

              <div className="grid gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-slate-500">Montant total</p>
                  <p className="mt-1 text-lg font-bold text-[#172554]">
                    {formatFCFA(quantity * unitPrice)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Reste à payer</p>
                  <p className="mt-1 text-lg font-bold text-orange-600">
                    {formatFCFA(remaining)}
                  </p>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">
                  Acompte déjà versé (FCFA)
                </label>
                <input
                  required
                  type="number"
                  min="0"
                  max={quantity * unitPrice}
                  value={paid}
                  onChange={(e) =>
                    setPaid(
                      Math.min(
                        quantity * unitPrice,
                        Math.max(0, Number(e.target.value)),
                      ),
                    )
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setShowCreate(false);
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
                  {editingOrder
                    ? "Enregistrer les modifications"
                    : "Créer la commande"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal détails */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <p className="text-xs font-semibold text-blue-600">
                  {selectedOrder.id}
                </p>
                <h2 className="mt-1 text-lg font-bold text-[#172554]">
                  Détails de la commande
                </h2>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <User size={15} /> Client
                  </div>
                  <p className="mt-2 font-semibold text-slate-700">
                    {selectedOrder.customer}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedOrder.phone}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <MapPin size={15} /> Adresse
                  </div>
                  <p className="mt-2 font-semibold text-slate-700">
                    {selectedOrder.address}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="mb-3 font-semibold text-[#172554]">
                  Articles commandés
                </h3>
                <div className="space-y-3">
                  {selectedOrder.products.map((product, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between rounded-xl border border-slate-100 p-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-700">
                          {product.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          Quantité : {product.quantity}
                        </p>
                      </div>
                      <p className="text-sm font-bold text-[#172554]">
                        {formatFCFA(product.quantity * product.price)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Total</span>
                  <strong>{formatFCFA(selectedOrder.total)}</strong>
                </div>
                <div className="mt-2 flex justify-between text-sm">
                  <span className="text-slate-500">Déjà payé</span>
                  <strong className="text-emerald-600">
                    {formatFCFA(selectedOrder.paid)}
                  </strong>
                </div>
                <div className="mt-2 flex justify-between border-t border-slate-200 pt-3 text-sm">
                  <span className="font-semibold text-slate-600">
                    Reste à payer
                  </span>
                  <strong className="text-orange-600">
                    {formatFCFA(selectedOrder.total - selectedOrder.paid)}
                  </strong>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-600">
                  État de la commande
                </label>
                <select
                  value={selectedOrder.status}
                  onChange={(e) =>
                    updateStatus(
                      selectedOrder.id,
                      e.target.value as OrderStatus,
                    )
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-400"
                >
                  <option>En attente</option>
                  <option>En préparation</option>
                  <option>Prête</option>
                  <option>En livraison</option>
                  <option>Livrée</option>
                  <option>Annulée</option>
                </select>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                {selectedOrder.paid < selectedOrder.total && (
                  <button
                    onClick={() => addPayment(selectedOrder)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    <Banknote size={17} />
                    Enregistrer un paiement
                  </button>
                )}
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation suppression */}
      {showDelete && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Trash2 size={22} />
            </div>
            <h3 className="mt-4 text-center text-lg font-bold text-[#172554]">
              Supprimer cette commande ?
            </h3>
            <p className="mt-2 text-center text-sm text-slate-500">
              Cette action supprimera la commande de la liste de démonstration.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowDelete(null)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600"
              >
                Annuler
              </button>
              <button
                onClick={() => deleteOrder(showDelete)}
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
