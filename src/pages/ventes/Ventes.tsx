import { useMemo, useState } from "react";
import {
  ShoppingCart,
  Search,
  Plus,
  Minus,
  Trash2,
  CreditCard,
  Banknote,
  Smartphone,
  Receipt,
  Clock,
  CheckCircle2,
//   AlertCircle,
  X,
  Wallet,
//   Store,
  Lock,
  Unlock,
  History,
  Package,
  User,
//   Calculator,
  TrendingUp,
} from "lucide-react";

type Product = {
  id: number;
  reference: string;
  nom: string;
  categorie: string;
  prix: number;
  stock: number;
};

type CartItem = Product & {
  quantity: number;
};

type Sale = {
  id: number;
  reference: string;
  client: string;
  date: string;
  montant: number;
  remise: number;
  modePaiement: string;
  statut: "Payée" | "En attente";
  caissier: string;
};

const initialProducts: Product[] = [
  {
    id: 1,
    reference: "PRD-001",
    nom: "Riz parfumé 25 kg",
    categorie: "Alimentation",
    prix: 22000,
    stock: 45,
  },
  {
    id: 2,
    reference: "PRD-002",
    nom: "Huile végétale 5 L",
    categorie: "Alimentation",
    prix: 5000,
    stock: 23,
  },
  {
    id: 3,
    reference: "PRD-003",
    nom: "Savon liquide 1 L",
    categorie: "Hygiène",
    prix: 1800,
    stock: 32,
  },
  {
    id: 4,
    reference: "PRD-004",
    nom: "Sucre blanc 1 kg",
    categorie: "Alimentation",
    prix: 850,
    stock: 80,
  },
  {
    id: 5,
    reference: "PRD-005",
    nom: "Eau minérale 1,5 L",
    categorie: "Boissons",
    prix: 400,
    stock: 60,
  },
  {
    id: 6,
    reference: "PRD-006",
    nom: "Lait en poudre 400 g",
    categorie: "Alimentation",
    prix: 3500,
    stock: 28,
  },
  {
    id: 7,
    reference: "PRD-007",
    nom: "Détergent en poudre 1 kg",
    categorie: "Entretien",
    prix: 1300,
    stock: 18,
  },
  {
    id: 8,
    reference: "PRD-008",
    nom: "Huile de palme 1 L",
    categorie: "Alimentation",
    prix: 1600,
    stock: 35,
  },
];

const initialSales: Sale[] = [
  {
    id: 1,
    reference: "VNT-00124",
    client: "Jean Mbarga",
    date: "07/12/2026 09:15",
    montant: 48500,
    remise: 0,
    modePaiement: "Espèces",
    statut: "Payée",
    caissier: "Marie Ngo",
  },
  {
    id: 2,
    reference: "VNT-00123",
    client: "Client de passage",
    date: "07/12/2026 08:45",
    montant: 22000,
    remise: 1000,
    modePaiement: "Orange Money",
    statut: "Payée",
    caissier: "Marie Ngo",
  },
  {
    id: 3,
    reference: "VNT-00122",
    client: "Paul Tchoumi",
    date: "06/12/2026 16:30",
    montant: 35000,
    remise: 0,
    modePaiement: "MTN MoMo",
    statut: "Payée",
    caissier: "Jean Mbarga",
  },
  {
    id: 4,
    reference: "VNT-00121",
    client: "Entreprise ABC",
    date: "06/12/2026 15:10",
    montant: 72000,
    remise: 2000,
    modePaiement: "À crédit",
    statut: "En attente",
    caissier: "Marie Ngo",
  },
];

const formatFCFA = (value: number) =>
  new Intl.NumberFormat("fr-FR").format(value) + " FCFA";

const paymentMethods = [
  "Espèces",
  "Orange Money",
  "MTN MoMo",
  "Virement bancaire",
  "Carte bancaire",
];

export default function Ventes() {
  const [products, setProducts] = useState(initialProducts);
  const [sales, setSales] = useState(initialSales);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Toutes");
  const [activeTab, setActiveTab] = useState<"caisse" | "historique">("caisse");

  const [selectedStore, setSelectedStore] = useState("Boutique Akwa");
  const [cashOpen, setCashOpen] = useState(true);
  const [openingAmount, setOpeningAmount] = useState(50000);
  const [cashAmount, setCashAmount] = useState(50000);

  const [client, setClient] = useState("");
  const [discount, setDiscount] = useState("0");
  const [paymentMethod, setPaymentMethod] = useState("Espèces");
  const [receivedAmount, setReceivedAmount] = useState("");
  const [saleStatus, setSaleStatus] = useState<"Payée" | "En attente">("Payée");

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showOpeningModal, setShowOpeningModal] = useState(false);
  const [showClosingModal, setShowClosingModal] = useState(false);
  const [showReceipt, setShowReceipt] = useState<Sale | null>(null);
  const [cashCount, setCashCount] = useState("");
  const [searchSales, setSearchSales] = useState("");

  const [filterStatus, setFilterStatus] = useState("Toutes");

  const categories = [
    "Toutes",
    ...Array.from(new Set(products.map((product) => product.categorie))),
  ];

  const filteredProducts = products.filter((product) => {
    const searchMatch = `${product.nom} ${product.reference}`
      .toLowerCase()
      .includes(search.toLowerCase());

    const categoryMatch =
      category === "Toutes" || product.categorie === category;

    return searchMatch && categoryMatch;
  });

  const subtotal = cart.reduce(
    (sum, item) => sum + item.prix * item.quantity,
    0,
  );

  const discountValue = Math.min(subtotal, Math.max(0, Number(discount) || 0));

  const total = subtotal - discountValue;

  const todaySales = sales.filter((sale) =>
    sale.date.startsWith(new Date().toLocaleDateString("fr-FR")),
  );

  const paidSales = todaySales.filter((sale) => sale.statut === "Payée");

  const todayRevenue = paidSales.reduce((sum, sale) => sum + sale.montant, 0);

  const cashRevenue = paidSales
    .filter((sale) => sale.modePaiement === "Espèces")
    .reduce((sum, sale) => sum + sale.montant, 0);

  const expectedCash = cashAmount + cashRevenue;

  const filteredSales = useMemo(() => {
    return sales.filter((sale) => {
      const searchMatch = `${sale.reference} ${sale.client} ${sale.caissier}`
        .toLowerCase()
        .includes(searchSales.toLowerCase());

      const statusMatch =
        filterStatus === "Toutes" || sale.statut === filterStatus;

      return searchMatch && statusMatch;
    });
  }, [sales, searchSales, filterStatus]);

  const addToCart = (product: Product) => {
    if (!cashOpen) {
      window.alert("Veuillez d'abord ouvrir la caisse.");
      return;
    }

    if (product.stock <= 0) {
      window.alert("Ce produit n'est plus disponible.");
      return;
    }

    setCart((previous) => {
      const existing = previous.find((item) => item.id === product.id);

      if (existing) {
        if (existing.quantity >= product.stock) {
          window.alert("Quantité disponible insuffisante.");
          return previous;
        }

        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, quantity: number) => {
    const product = products.find((item) => item.id === id);

    if (!product) return;

    if (quantity <= 0) {
      setCart((previous) => previous.filter((item) => item.id !== id));
      return;
    }

    if (quantity > product.stock) {
      window.alert("Quantité supérieure au stock disponible.");
      return;
    }

    setCart((previous) =>
      previous.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
  };

  const removeFromCart = (id: number) => {
    setCart((previous) => previous.filter((item) => item.id !== id));
  };

  const openPayment = () => {
    if (!cashOpen) {
      window.alert(
        "La caisse est fermée. Ouvrez-la avant d'effectuer une vente.",
      );
      return;
    }

    if (cart.length === 0) {
      window.alert("Ajoutez au moins un produit au panier.");
      return;
    }

    setSaleStatus("Payée");
    setReceivedAmount(String(total));
    setShowPaymentModal(true);
  };

  const confirmSale = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (cart.length === 0) return;

    if (
      saleStatus === "Payée" &&
      paymentMethod === "Espèces" &&
      Number(receivedAmount) < total
    ) {
      window.alert("Le montant reçu est insuffisant.");
      return;
    }

    const insufficientStock = cart.some((item) => {
      const product = products.find((p) => p.id === item.id);
      return !product || product.stock < item.quantity;
    });

    if (insufficientStock) {
      window.alert("Le stock a changé. Vérifiez les quantités disponibles.");
      return;
    }

    const now = new Date();
    const date =
      now.toLocaleDateString("fr-FR") +
      " " +
      now.toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
      });

    const newId = Math.max(0, ...sales.map((sale) => sale.id)) + 1;

    const newSale: Sale = {
      id: newId,
      reference: `VNT-${String(124 + newId).padStart(5, "0")}`,
      client: client.trim() || "Client de passage",
      date,
      montant: total,
      remise: discountValue,
      modePaiement: saleStatus === "En attente" ? "À crédit" : paymentMethod,
      statut: saleStatus,
      caissier: "Marie Ngo",
    };

    setSales((previous) => [newSale, ...previous]);

    setProducts((previous) =>
      previous.map((product) => {
        const soldItem = cart.find((item) => item.id === product.id);

        return soldItem
          ? { ...product, stock: product.stock - soldItem.quantity }
          : product;
      }),
    );

    if (saleStatus === "Payée" && paymentMethod === "Espèces") {
      setCashAmount((previous) => previous + total);
    }

    setShowPaymentModal(false);
    setShowReceipt(newSale);
    setCart([]);
    setClient("");
    setDiscount("0");
    setReceivedAmount("");
  };

  const openCash = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const amount = Math.max(0, Number(openingAmount));

    setCashAmount(amount);
    setCashOpen(true);
    setShowOpeningModal(false);
  };

  const closeCash = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const counted = Number(cashCount);

    if (!Number.isFinite(counted) || counted < 0) {
      window.alert("Saisissez un montant valide.");
      return;
    }

    const difference = counted - expectedCash;

    window.alert(
      `Clôture simulée.\nMontant attendu : ${formatFCFA(expectedCash)}\nMontant compté : ${formatFCFA(counted)}\nÉcart : ${formatFCFA(difference)}`,
    );

    setCashOpen(false);
    setCart([]);
    setShowClosingModal(false);
    setCashCount("");
  };

  return (
    <div className="space-y-7">
      {/* En-tête */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-gray-400">
            <span>Gestion commerciale</span>
            <span>/</span>
            <span className="text-blue-600">Ventes & Caisses</span>
          </div>

          <h1 className="text-2xl font-bold text-[#172554]">
            Ventes & Caisses
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Gérez vos transactions et vos encaissements.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedStore}
            onChange={(e) => setSelectedStore(e.target.value)}
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-600 outline-none focus:border-blue-500"
          >
            <option>Boutique Akwa</option>
            <option>Boutique Bonamoussadi</option>
            <option>Boutique Bépanda</option>
          </select>

          <span
            className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold ${
              cashOpen ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                cashOpen ? "bg-green-500" : "bg-red-500"
              }`}
            />
            {cashOpen ? "Caisse ouverte" : "Caisse fermée"}
          </span>
        </div>
      </div>

      {/* Indicateurs */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Chiffre d'affaires du jour",
            value: formatFCFA(todayRevenue),
            description: "Ventes payées",
            icon: TrendingUp,
            color: "bg-blue-50 text-blue-600",
          },
          {
            title: "Nombre de ventes",
            value: todaySales.length,
            description: "Transactions enregistrées",
            icon: ShoppingCart,
            color: "bg-purple-50 text-purple-600",
          },
          {
            title: "Encaissements espèces",
            value: formatFCFA(cashRevenue),
            description: "Paiements en espèces",
            icon: Banknote,
            color: "bg-green-50 text-green-600",
          },
          {
            title: "Ventes en attente",
            value: sales.filter((sale) => sale.statut === "En attente").length,
            description: "Paiements à régulariser",
            icon: Clock,
            color: "bg-orange-50 text-orange-600",
          },
        ].map((stat) => (
          <div
            key={stat.title}
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm text-gray-500">{stat.title}</p>
                <h2 className="mt-2 text-xl font-bold text-[#172554]">
                  {stat.value}
                </h2>
              </div>
              <div className={`rounded-xl p-3 ${stat.color}`}>
                <stat.icon size={22} />
              </div>
            </div>
            <p className="mt-3 text-xs text-gray-400">{stat.description}</p>
          </div>
        ))}
      </div>

      {/* Gestion caisse */}
      <div className="flex flex-col justify-between gap-5 rounded-2xl bg-[#172554] p-6 text-white lg:flex-row lg:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-blue-200">
            <Wallet size={18} />
            Gestion de la caisse
          </div>

          <p className="mt-3 text-3xl font-bold">
            {formatFCFA(cashOpen ? expectedCash : cashAmount)}
          </p>

          <p className="mt-1 text-sm text-blue-200">
            {cashOpen
              ? "Solde théorique en espèces"
              : "Dernier solde enregistré (simulation)"}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {cashOpen ? (
            <>
              <button
                onClick={() => setShowClosingModal(true)}
                className="flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Lock size={17} />
                Clôturer la caisse
              </button>
              <div className="flex items-center gap-2 rounded-xl bg-green-500/20 px-4 py-3 text-sm font-semibold text-green-200">
                <CheckCircle2 size={17} />
                Session active
              </div>
            </>
          ) : (
            <button
              onClick={() => setShowOpeningModal(true)}
              className="flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600"
            >
              <Unlock size={17} />
              Ouvrir la caisse
            </button>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-6 border-b border-gray-200">
        <button
          onClick={() => setActiveTab("caisse")}
          className={`flex items-center gap-2 border-b-2 pb-3 text-sm font-semibold ${
            activeTab === "caisse"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-400 hover:text-gray-700"
          }`}
        >
          <ShoppingCart size={17} />
          Nouvelle vente
        </button>

        <button
          onClick={() => setActiveTab("historique")}
          className={`flex items-center gap-2 border-b-2 pb-3 text-sm font-semibold ${
            activeTab === "historique"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-400 hover:text-gray-700"
          }`}
        >
          <History size={17} />
          Historique des ventes
        </button>
      </div>

      {activeTab === "caisse" ? (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_390px]">
          {/* Catalogue */}
          <div className="min-w-0 space-y-5">
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex flex-col gap-4">
                <div>
                  <h2 className="font-bold text-[#172554]">
                    Catalogue des produits
                  </h2>
                  <p className="mt-1 text-xs text-gray-400">
                    Sélectionnez les articles à ajouter à la vente.
                  </p>
                </div>

                <div className="relative">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Rechercher un produit..."
                    className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {categories.map((item) => (
                    <button
                      key={item}
                      onClick={() => setCategory(item)}
                      className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                        category === item
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-500 hover:bg-blue-50 hover:text-blue-600"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {!cashOpen && (
              <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
                La caisse est fermée. Ouvrez une session pour commencer les
                ventes.
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => {
                const cartItem = cart.find((item) => item.id === product.id);

                return (
                  <div
                    key={product.id}
                    className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between">
                      <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                        <Package size={23} />
                      </div>
                      <span className="rounded-lg bg-gray-50 px-2 py-1 text-[10px] font-semibold text-gray-400">
                        {product.reference}
                      </span>
                    </div>

                    <h3 className="mt-4 font-semibold text-[#172554]">
                      {product.nom}
                    </h3>

                    <p className="mt-1 text-xs text-gray-400">
                      {product.categorie}
                    </p>

                    <div className="mt-4 flex items-end justify-between">
                      <div>
                        <p className="text-xs text-gray-400">Prix de vente</p>
                        <p className="mt-1 font-bold text-blue-600">
                          {formatFCFA(product.prix)}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-semibold ${
                          product.stock > 0 ? "text-green-600" : "text-red-500"
                        }`}
                      >
                        Stock : {product.stock}
                      </span>
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      disabled={!cashOpen || product.stock === 0}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#172554] py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
                    >
                      <Plus size={16} />
                      {cartItem
                        ? `Ajouter (${cartItem.quantity})`
                        : "Ajouter au panier"}
                    </button>
                  </div>
                );
              })}
            </div>

            {filteredProducts.length === 0 && (
              <div className="rounded-2xl border border-gray-100 bg-white p-12 text-center">
                <Package size={30} className="mx-auto text-gray-300" />
                <p className="mt-3 text-sm text-gray-500">
                  Aucun produit trouvé.
                </p>
              </div>
            )}
          </div>

          {/* Panier */}
          <div className="h-fit overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm xl:sticky xl:top-24">
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <div>
                <h2 className="font-bold text-[#172554]">Panier de vente</h2>
                <p className="mt-1 text-xs text-gray-400">
                  {cart.length} référence(s) sélectionnée(s)
                </p>
              </div>
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <ShoppingCart size={21} />
              </div>
            </div>

            <div className="border-b border-gray-100 p-5">
              <label className="mb-2 flex items-center gap-2 text-xs font-semibold text-gray-500">
                <User size={15} />
                Client
              </label>
              <input
                value={client}
                onChange={(e) => setClient(e.target.value)}
                placeholder="Nom du client (facultatif)"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div className="max-h-[400px] min-h-[160px] space-y-4 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gray-50 text-gray-300">
                    <ShoppingCart size={25} />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-gray-500">
                    Votre panier est vide
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Sélectionnez des produits pour commencer.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="border-b border-gray-100 pb-4">
                    <div className="flex justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-[#172554]">
                          {item.nom}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {formatFCFA(item.prix)}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="h-fit rounded-lg p-2 text-red-400 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="rounded-lg border border-gray-200 p-1.5 text-gray-500 hover:bg-gray-50"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-5 text-center text-sm font-bold text-[#172554]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="rounded-lg border border-gray-200 p-1.5 text-gray-500 hover:bg-gray-50"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <p className="text-sm font-bold text-[#172554]">
                        {formatFCFA(item.prix * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="space-y-4 border-t border-gray-100 bg-gray-50/70 p-5">
              <div className="flex justify-between text-sm text-gray-500">
                <span>Sous-total</span>
                <span className="font-semibold text-gray-700">
                  {formatFCFA(subtotal)}
                </span>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-gray-500">
                  Remise (FCFA)
                </label>
                <input
                  type="number"
                  min="0"
                  max={subtotal}
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-between border-t border-gray-200 pt-4">
                <span className="font-bold text-[#172554]">Total à payer</span>
                <span className="text-lg font-bold text-blue-600">
                  {formatFCFA(total)}
                </span>
              </div>

              <button
                onClick={openPayment}
                disabled={cart.length === 0 || !cashOpen}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:shadow-none"
              >
                <CreditCard size={18} />
                Procéder au paiement
              </button>

              <p className="text-center text-[11px] text-gray-400">
                Vérifiez le panier avant de valider la vente.
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Historique */
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-bold text-[#172554]">
                Historique des transactions
              </h2>
              <p className="mt-1 text-xs text-gray-400">
                Consultez les ventes et leurs moyens de paiement.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  value={searchSales}
                  onChange={(e) => setSearchSales(e.target.value)}
                  placeholder="Référence ou client..."
                  className="rounded-xl border border-gray-200 py-2.5 pl-9 pr-4 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500"
              >
                <option value="Toutes">Tous les statuts</option>
                <option value="Payée">Payées</option>
                <option value="En attente">En attente</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-400">
                <tr>
                  <th className="px-6 py-4 font-semibold">Référence</th>
                  <th className="px-6 py-4 font-semibold">Client</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Montant</th>
                  <th className="px-6 py-4 font-semibold">Paiement</th>
                  <th className="px-6 py-4 font-semibold">Statut</th>
                  <th className="px-6 py-4 text-right font-semibold">Reçu</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredSales.map((sale) => (
                  <tr key={sale.id} className="hover:bg-blue-50/30">
                    <td className="px-6 py-4 text-sm font-semibold text-blue-600">
                      {sale.reference}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {sale.client}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {sale.date}
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-[#172554]">
                      {formatFCFA(sale.montant)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {sale.modePaiement}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                          sale.statut === "Payée"
                            ? "bg-green-50 text-green-700"
                            : "bg-orange-50 text-orange-600"
                        }`}
                      >
                        {sale.statut}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setShowReceipt(sale)}
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                        title="Consulter le reçu"
                      >
                        <Receipt size={18} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredSales.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-12 text-center text-sm text-gray-400"
                    >
                      Aucune vente trouvée.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-100 px-6 py-4 text-xs text-gray-400">
            {filteredSales.length} transaction(s) affichée(s)
          </div>
        </div>
      )}

      {/* Modal paiement */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#172554]/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 p-6">
              <div>
                <h2 className="text-xl font-bold text-[#172554]">
                  Finaliser la vente
                </h2>
                <p className="mt-1 text-sm text-gray-400">
                  Confirmez les informations de paiement.
                </p>
              </div>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={confirmSale} className="space-y-5 p-6">
              <div className="rounded-2xl bg-blue-50 p-5 text-center">
                <p className="text-sm text-blue-600">Montant total à payer</p>
                <p className="mt-2 text-3xl font-bold text-[#172554]">
                  {formatFCFA(total)}
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-600">
                  Mode de paiement
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {paymentMethods.map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`flex items-center gap-2 rounded-xl border p-3 text-left text-xs font-semibold transition ${
                        paymentMethod === method
                          ? "border-blue-500 bg-blue-50 text-blue-700"
                          : "border-gray-200 text-gray-500 hover:border-blue-200"
                      }`}
                    >
                      {method === "Espèces" ? (
                        <Banknote size={18} />
                      ) : method.includes("Money") ||
                        method.includes("MoMo") ? (
                        <Smartphone size={18} />
                      ) : (
                        <CreditCard size={18} />
                      )}
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-600">
                  Statut de la vente
                </label>
                <select
                  value={saleStatus}
                  onChange={(e) =>
                    setSaleStatus(e.target.value as "Payée" | "En attente")
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="Payée">Payée intégralement</option>
                  <option value="En attente">En attente / À crédit</option>
                </select>
              </div>

              {saleStatus === "Payée" && paymentMethod === "Espèces" && (
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-600">
                    Montant reçu (FCFA)
                  </label>
                  <input
                    required
                    type="number"
                    min={total}
                    value={receivedAmount}
                    onChange={(e) => setReceivedAmount(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                  <div className="mt-3 flex justify-between rounded-xl bg-gray-50 p-3 text-sm">
                    <span className="text-gray-500">Monnaie à rendre</span>
                    <span className="font-bold text-green-600">
                      {formatFCFA(
                        Math.max(0, Number(receivedAmount || 0) - total),
                      )}
                    </span>
                  </div>
                </div>
              )}

              {saleStatus === "En attente" && (
                <div className="rounded-xl border border-orange-100 bg-orange-50 p-4 text-xs leading-5 text-orange-700">
                  Cette vente sera enregistrée comme impayée. Le suivi du crédit
                  et des règlements sera développé dans le module Clients et
                  Finances.
                </div>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Confirmer la vente
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal ouverture */}
      {showOpeningModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#172554]/50 p-4 backdrop-blur-sm">
          <form
            onSubmit={openCash}
            className="w-full max-w-md space-y-5 rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#172554]">
                Ouverture de caisse
              </h2>
              <button type="button" onClick={() => setShowOpeningModal(false)}>
                <X size={20} className="text-gray-400" />
              </button>
            </div>

            <p className="text-sm text-gray-500">
              Indiquez le montant initial présent dans la caisse.
            </p>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-600">
                Fond de caisse (FCFA)
              </label>
              <input
                required
                min="0"
                type="number"
                value={openingAmount}
                onChange={(e) => setOpeningAmount(Number(e.target.value))}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Confirmer l'ouverture
            </button>
          </form>
        </div>
      )}

      {/* Modal clôture */}
      {showClosingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#172554]/50 p-4 backdrop-blur-sm">
          <form
            onSubmit={closeCash}
            className="w-full max-w-md space-y-5 rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#172554]">
                Clôture de caisse
              </h2>
              <button type="button" onClick={() => setShowClosingModal(false)}>
                <X size={20} className="text-gray-400" />
              </button>
            </div>

            <div className="rounded-xl bg-blue-50 p-4">
              <p className="text-xs text-blue-600">Solde théorique attendu</p>
              <p className="mt-1 text-2xl font-bold text-[#172554]">
                {formatFCFA(expectedCash)}
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-600">
                Montant réellement compté (FCFA)
              </label>
              <input
                required
                min="0"
                type="number"
                value={cashCount}
                onChange={(e) => setCashCount(e.target.value)}
                placeholder="Saisir le montant compté"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#172554] py-3 font-semibold text-white hover:bg-blue-800"
            >
              Confirmer la clôture
            </button>
          </form>
        </div>
      )}

      {/* Reçu */}
      {showReceipt && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#172554]/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green-600">
                <CheckCircle2 size={30} />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#172554]">
                TCHOKOS Plus
              </h2>
              <p className="mt-1 text-xs text-gray-400">Reçu de vente</p>
            </div>

            <div className="my-6 border-y border-dashed border-gray-200 py-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Référence</span>
                <span className="font-semibold text-[#172554]">
                  {showReceipt.reference}
                </span>
              </div>
              <div className="mt-3 flex justify-between text-sm">
                <span className="text-gray-400">Client</span>
                <span className="font-medium text-gray-700">
                  {showReceipt.client}
                </span>
              </div>
              <div className="mt-3 flex justify-between text-sm">
                <span className="text-gray-400">Date</span>
                <span className="text-gray-700">{showReceipt.date}</span>
              </div>
              <div className="mt-3 flex justify-between text-sm">
                <span className="text-gray-400">Paiement</span>
                <span className="text-gray-700">
                  {showReceipt.modePaiement}
                </span>
              </div>
              <div className="mt-3 flex justify-between text-sm">
                <span className="text-gray-400">Statut</span>
                <span className="font-semibold text-green-600">
                  {showReceipt.statut}
                </span>
              </div>
            </div>

            <div className="flex justify-between">
              <span className="font-semibold text-[#172554]">Total</span>
              <span className="text-xl font-bold text-blue-600">
                {formatFCFA(showReceipt.montant)}
              </span>
            </div>

            <p className="mt-5 text-center text-xs text-gray-400">
              Merci pour votre confiance !
            </p>

            <button
              onClick={() => setShowReceipt(null)}
              className="mt-6 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Fermer le reçu
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
