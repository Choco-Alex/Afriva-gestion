import { useMemo, useState } from "react";
import {
  Boxes,
  Package,
  ArrowDownToLine,
//   ArrowUpFromLine,
  ArrowLeftRight,
  ClipboardList,
  AlertTriangle,
  Search,
  Plus,
  X,
  History,
  Warehouse,
  Store,
  TrendingUp,
//   CheckCircle2,
} from "lucide-react";

type StockItem = {
  id: number;
  produit: string;
  reference: string;
  etablissement: string;
  quantite: number;
  seuil: number;
  prixAchat: number;
  unite: string;
};

type Movement = {
  id: number;
  reference: string;
  produit: string;
  type: "Entrée" | "Sortie" | "Transfert" | "Perte";
  quantite: number;
  origine: string;
  destination: string;
  date: string;
  motif: string;
};

const initialStocks: StockItem[] = [
  {
    id: 1,
    produit: "Riz parfumé 25 kg",
    reference: "PRD-001",
    etablissement: "Boutique Akwa",
    quantite: 25,
    seuil: 10,
    prixAchat: 18500,
    unite: "Sac",
  },
  {
    id: 2,
    produit: "Huile végétale 5 L",
    reference: "PRD-002",
    etablissement: "Boutique Akwa",
    quantite: 5,
    seuil: 15,
    prixAchat: 4200,
    unite: "Bidon",
  },
  {
    id: 3,
    produit: "Savon liquide 1 L",
    reference: "PRD-003",
    etablissement: "Boutique Akwa",
    quantite: 32,
    seuil: 10,
    prixAchat: 1200,
    unite: "Unité",
  },
  {
    id: 4,
    produit: "Sucre blanc 1 kg",
    reference: "PRD-004",
    etablissement: "Boutique Akwa",
    quantite: 40,
    seuil: 20,
    prixAchat: 650,
    unite: "Paquet",
  },
  {
    id: 5,
    produit: "Riz parfumé 25 kg",
    reference: "PRD-001",
    etablissement: "Boutique Bonamoussadi",
    quantite: 12,
    seuil: 10,
    prixAchat: 18500,
    unite: "Sac",
  },
  {
    id: 6,
    produit: "Huile végétale 5 L",
    reference: "PRD-002",
    etablissement: "Boutique Bonamoussadi",
    quantite: 18,
    seuil: 15,
    prixAchat: 4200,
    unite: "Bidon",
  },
  {
    id: 7,
    produit: "Eau minérale 1,5 L",
    reference: "PRD-005",
    etablissement: "Boutique Bonamoussadi",
    quantite: 8,
    seuil: 24,
    prixAchat: 250,
    unite: "Bouteille",
  },
  {
    id: 8,
    produit: "Riz parfumé 25 kg",
    reference: "PRD-001",
    etablissement: "Boutique Bépanda",
    quantite: 8,
    seuil: 10,
    prixAchat: 18500,
    unite: "Sac",
  },
  {
    id: 9,
    produit: "Savon liquide 1 L",
    reference: "PRD-003",
    etablissement: "Boutique Bépanda",
    quantite: 20,
    seuil: 10,
    prixAchat: 1200,
    unite: "Unité",
  },
  {
    id: 10,
    produit: "Riz parfumé 25 kg",
    reference: "PRD-001",
    etablissement: "Entrepôt Central",
    quantite: 80,
    seuil: 20,
    prixAchat: 18500,
    unite: "Sac",
  },
  {
    id: 11,
    produit: "Huile végétale 5 L",
    reference: "PRD-002",
    etablissement: "Entrepôt Central",
    quantite: 60,
    seuil: 20,
    prixAchat: 4200,
    unite: "Bidon",
  },
  {
    id: 12,
    produit: "Sucre blanc 1 kg",
    reference: "PRD-004",
    etablissement: "Entrepôt Central",
    quantite: 120,
    seuil: 30,
    prixAchat: 650,
    unite: "Paquet",
  },
];

const establishments = [
  "Boutique Akwa",
  "Boutique Bonamoussadi",
  "Boutique Bépanda",
  "Entrepôt Central",
];

const initialMovements: Movement[] = [
  {
    id: 1,
    reference: "MVT-001",
    produit: "Riz parfumé 25 kg",
    type: "Entrée",
    quantite: 50,
    origine: "Fournisseur",
    destination: "Entrepôt Central",
    date: "07/12/2026",
    motif: "Approvisionnement initial",
  },
  {
    id: 2,
    reference: "MVT-002",
    produit: "Huile végétale 5 L",
    type: "Transfert",
    quantite: 20,
    origine: "Entrepôt Central",
    destination: "Boutique Akwa",
    date: "07/12/2026",
    motif: "Réapprovisionnement",
  },
  {
    id: 3,
    reference: "MVT-003",
    produit: "Eau minérale 1,5 L",
    type: "Sortie",
    quantite: 5,
    origine: "Boutique Bonamoussadi",
    destination: "Client",
    date: "06/12/2026",
    motif: "Sortie de marchandises",
  },
];

const formatFCFA = (value: number) =>
  new Intl.NumberFormat("fr-FR").format(value) + " FCFA";

export default function Stocks() {
  const [stocks, setStocks] = useState(initialStocks);
  const [movements, setMovements] = useState(initialMovements);
  const [search, setSearch] = useState("");
  const [establishmentFilter, setEstablishmentFilter] = useState("Tous");
  const [statusFilter, setStatusFilter] = useState("Tous");
  const [activeTab, setActiveTab] = useState<"stocks" | "movements">("stocks");
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    type: "Entrée" as Movement["type"],
    produit: "PRD-001",
    quantite: "",
    origine: "Entrepôt Central",
    destination: "Boutique Akwa",
    motif: "",
  });

  const totalQuantity = stocks.reduce((sum, item) => sum + item.quantite, 0);

  const totalValue = stocks.reduce(
    (sum, item) => sum + item.quantite * item.prixAchat,
    0,
  );

  const lowStockItems = stocks.filter(
    (item) => item.quantite > 0 && item.quantite <= item.seuil,
  );

  const outOfStockItems = stocks.filter((item) => item.quantite === 0);

  const filteredStocks = useMemo(() => {
    return stocks.filter((item) => {
      const searchMatch =
        `${item.produit} ${item.reference} ${item.etablissement}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const establishmentMatch =
        establishmentFilter === "Tous" ||
        item.etablissement === establishmentFilter;

      const statusMatch =
        statusFilter === "Tous" ||
        (statusFilter === "Disponible" && item.quantite > item.seuil) ||
        (statusFilter === "Stock faible" &&
          item.quantite > 0 &&
          item.quantite <= item.seuil) ||
        (statusFilter === "Rupture" && item.quantite === 0);

      return searchMatch && establishmentMatch && statusMatch;
    });
  }, [stocks, search, establishmentFilter, statusFilter]);

  const productOptions = Array.from(
    new Map(
      stocks.map((item) => [
        item.reference,
        {
          reference: item.reference,
          produit: item.produit,
          unite: item.unite,
        },
      ]),
    ).values(),
  );

  const openModal = (type: Movement["type"]) => {
    setForm({
      type,
      produit: productOptions[0]?.reference ?? "",
      quantite: "",
      origine: type === "Entrée" ? "Fournisseur" : "Entrepôt Central",
      destination: "Boutique Akwa",
      motif: "",
    });
    setShowModal(true);
  };

  const handleMovement = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const quantity = Number(form.quantite);

    if (!Number.isInteger(quantity) || quantity <= 0) {
      window.alert("Saisissez une quantité entière supérieure à zéro.");
      return;
    }

    if (!form.produit) {
      window.alert("Sélectionnez un produit.");
      return;
    }

    if (
      (form.type === "Transfert" ||
        form.type === "Sortie" ||
        form.type === "Perte") &&
      !stocks.some(
        (item) =>
          item.reference === form.produit &&
          item.etablissement === form.origine &&
          item.quantite >= quantity,
      )
    ) {
      window.alert("Stock insuffisant dans l'établissement sélectionné.");
      return;
    }

    if (form.type === "Transfert" && form.origine === form.destination) {
      window.alert("Choisissez deux établissements différents.");
      return;
    }

    const selectedProduct = productOptions.find(
      (item) => item.reference === form.produit,
    );

    if (!selectedProduct) return;

    const source = form.origine;
    const destination = form.destination;

    setStocks((previous) => {
      let updated = [...previous];

      if (form.type === "Entrée") {
        const target = updated.find(
          (item) =>
            item.reference === form.produit &&
            item.etablissement === destination,
        );

        if (target) {
          updated = updated.map((item) =>
            item.id === target.id
              ? { ...item, quantite: item.quantite + quantity }
              : item,
          );
        } else {
          const template = updated.find(
            (item) => item.reference === form.produit,
          );

          if (template) {
            updated.push({
              ...template,
              id: Math.max(0, ...updated.map((item) => item.id)) + 1,
              etablissement: destination,
              quantite: quantity,
            });
          }
        }
      }

      if (
        form.type === "Sortie" ||
        form.type === "Perte" ||
        form.type === "Transfert"
      ) {
        updated = updated.map((item) =>
          item.reference === form.produit && item.etablissement === source
            ? { ...item, quantite: item.quantite - quantity }
            : item,
        );
      }

      if (form.type === "Transfert") {
        const target = updated.find(
          (item) =>
            item.reference === form.produit &&
            item.etablissement === destination,
        );

        if (target) {
          updated = updated.map((item) =>
            item.id === target.id
              ? { ...item, quantite: item.quantite + quantity }
              : item,
          );
        } else {
          const template = updated.find(
            (item) => item.reference === form.produit,
          );

          if (template) {
            updated.push({
              ...template,
              id: Math.max(0, ...updated.map((item) => item.id)) + 1,
              etablissement: destination,
              quantite: quantity,
            });
          }
        }
      }

      return updated;
    });

    const newMovement: Movement = {
      id: Math.max(0, ...movements.map((item) => item.id)) + 1,
      reference: `MVT-${String(movements.length + 1).padStart(3, "0")}`,
      produit: selectedProduct.produit,
      type: form.type,
      quantite: quantity,
      origine: form.type === "Entrée" ? "Fournisseur" : source,
      destination:
        form.type === "Sortie" || form.type === "Perte"
          ? form.type === "Sortie"
            ? "Client"
            : "Perte / Casse"
          : destination,
      date: new Date().toLocaleDateString("fr-FR"),
      motif: form.motif || "Opération de stock",
    };

    setMovements((previous) => [newMovement, ...previous]);
    setShowModal(false);
  };

  const getStatus = (item: StockItem) => {
    if (item.quantite === 0) {
      return {
        label: "Rupture",
        className: "bg-red-50 text-red-600",
      };
    }

    if (item.quantite <= item.seuil) {
      return {
        label: "Stock faible",
        className: "bg-orange-50 text-orange-600",
      };
    }

    return {
      label: "Disponible",
      className: "bg-green-50 text-green-700",
    };
  };

  const movementColor = (type: Movement["type"]) => {
    if (type === "Entrée") return "bg-green-50 text-green-600";
    if (type === "Sortie") return "bg-blue-50 text-blue-600";
    if (type === "Transfert") return "bg-purple-50 text-purple-600";
    return "bg-red-50 text-red-600";
  };

  return (
    <div className="space-y-7">
      {/* En-tête */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-gray-400">
            <span>Gestion commerciale</span>
            <span>/</span>
            <span className="text-blue-600">Stocks</span>
          </div>

          <h1 className="text-2xl font-bold text-[#172554]">
            Gestion des stocks
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Suivez les marchandises et les mouvements de votre réseau.
          </p>
        </div>

        <button
          onClick={() => openModal("Entrée")}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Enregistrer un mouvement
        </button>
      </div>

      {/* Indicateurs */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Quantité totale",
            value: totalQuantity.toLocaleString("fr-FR"),
            description: "Unités toutes références confondues",
            icon: Boxes,
            color: "bg-blue-50 text-blue-600",
          },
          {
            title: "Valeur du stock",
            value: formatFCFA(totalValue),
            description: "Valorisation au prix d'achat",
            icon: TrendingUp,
            color: "bg-purple-50 text-purple-600",
          },
          {
            title: "Stocks faibles",
            value: lowStockItems.length,
            description: "Sous le seuil d'alerte",
            icon: AlertTriangle,
            color: "bg-orange-50 text-orange-600",
          },
          {
            title: "Ruptures",
            value: outOfStockItems.length,
            description: "Références sans disponibilité",
            icon: Package,
            color: "bg-red-50 text-red-600",
          },
        ].map((stat) => (
          <div
            key={stat.title}
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm text-gray-500">{stat.title}</p>
                <h2 className="mt-2 text-2xl font-bold text-[#172554]">
                  {stat.value}
                </h2>
              </div>
              <div className={`rounded-xl p-3 ${stat.color}`}>
                <stat.icon size={23} />
              </div>
            </div>
            <p className="mt-3 text-xs text-gray-400">{stat.description}</p>
          </div>
        ))}
      </div>

      {/* Alertes */}
      {(lowStockItems.length > 0 || outOfStockItems.length > 0) && (
        <div className="rounded-2xl border border-orange-100 bg-orange-50/60 p-5">
          <div className="mb-4 flex items-center gap-2">
            <AlertTriangle size={19} className="text-orange-600" />
            <h2 className="font-bold text-[#172554]">
              Alertes de réapprovisionnement
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[...outOfStockItems, ...lowStockItems].slice(0, 4).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-xl border border-orange-100 bg-white p-3"
              >
                <div>
                  <p className="text-sm font-semibold text-gray-700">
                    {item.produit}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    {item.etablissement}
                  </p>
                </div>
                <span className="text-sm font-bold text-orange-600">
                  {item.quantite} / {item.seuil}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions rapides */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <button
          onClick={() => openModal("Entrée")}
          className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 text-left shadow-sm transition hover:border-green-200 hover:shadow-md"
        >
          <div className="rounded-xl bg-green-50 p-3 text-green-600">
            <ArrowDownToLine size={23} />
          </div>
          <div>
            <p className="font-semibold text-[#172554]">Nouvel arrivage</p>
            <p className="mt-1 text-xs text-gray-400">
              Ajouter des marchandises
            </p>
          </div>
        </button>

        <button
          onClick={() => openModal("Transfert")}
          className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 text-left shadow-sm transition hover:border-purple-200 hover:shadow-md"
        >
          <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
            <ArrowLeftRight size={23} />
          </div>
          <div>
            <p className="font-semibold text-[#172554]">Transfert de stock</p>
            <p className="mt-1 text-xs text-gray-400">
              Entre deux établissements
            </p>
          </div>
        </button>

        <button
          onClick={() => openModal("Perte")}
          className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 text-left shadow-sm transition hover:border-red-200 hover:shadow-md"
        >
          <div className="rounded-xl bg-red-50 p-3 text-red-600">
            <ClipboardList size={23} />
          </div>
          <div>
            <p className="font-semibold text-[#172554]">Déclarer une perte</p>
            <p className="mt-1 text-xs text-gray-400">
              Casse, dommage ou perte
            </p>
          </div>
        </button>
      </div>

      {/* Onglets */}
      <div className="flex gap-6 border-b border-gray-200">
        <button
          onClick={() => setActiveTab("stocks")}
          className={`flex items-center gap-2 border-b-2 pb-3 text-sm font-semibold transition ${
            activeTab === "stocks"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-400 hover:text-gray-700"
          }`}
        >
          <Package size={17} />
          État des stocks
        </button>

        <button
          onClick={() => setActiveTab("movements")}
          className={`flex items-center gap-2 border-b-2 pb-3 text-sm font-semibold transition ${
            activeTab === "movements"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-400 hover:text-gray-700"
          }`}
        >
          <History size={17} />
          Historique des mouvements
        </button>
      </div>

      {activeTab === "stocks" ? (
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-gray-100 p-5">
            <div>
              <h2 className="font-bold text-[#172554]">
                Disponibilité des produits
              </h2>
              <p className="mt-1 text-xs text-gray-400">
                Consultez les quantités par établissement.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:flex-row">
              <div className="relative flex-1">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Rechercher un produit..."
                  className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <select
                value={establishmentFilter}
                onChange={(e) => setEstablishmentFilter(e.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600 outline-none focus:border-blue-500"
              >
                <option value="Tous">Tous les établissements</option>
                {establishments.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600 outline-none focus:border-blue-500"
              >
                <option value="Tous">Tous les états</option>
                <option value="Disponible">Disponible</option>
                <option value="Stock faible">Stock faible</option>
                <option value="Rupture">Rupture</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-400">
                <tr>
                  <th className="px-6 py-4 font-semibold">Produit</th>
                  <th className="px-6 py-4 font-semibold">Établissement</th>
                  <th className="px-6 py-4 font-semibold">Quantité</th>
                  <th className="px-6 py-4 font-semibold">Seuil d'alerte</th>
                  <th className="px-6 py-4 font-semibold">Valeur du stock</th>
                  <th className="px-6 py-4 font-semibold">État</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredStocks.map((item) => {
                  const status = getStatus(item);

                  return (
                    <tr key={item.id} className="hover:bg-blue-50/30">
                      <td className="px-6 py-4">
                        <p className="text-sm font-semibold text-[#172554]">
                          {item.produit}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {item.reference}
                        </p>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          {item.etablissement.includes("Entrepôt") ? (
                            <Warehouse size={16} className="text-purple-500" />
                          ) : (
                            <Store size={16} className="text-blue-500" />
                          )}
                          {item.etablissement}
                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm font-semibold text-[#172554]">
                        {item.quantite} {item.unite.toLowerCase()}(s)
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-500">
                        {item.seuil}
                      </td>

                      <td className="px-6 py-4 text-sm font-semibold text-gray-700">
                        {formatFCFA(item.quantite * item.prixAchat)}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${status.className}`}
                        >
                          {status.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}

                {filteredStocks.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-12 text-center text-sm text-gray-400"
                    >
                      Aucun stock ne correspond à votre recherche.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-100 px-6 py-4 text-xs text-gray-400">
            {filteredStocks.length} ligne(s) de stock affichée(s)
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-5">
            <h2 className="font-bold text-[#172554]">
              Historique des mouvements
            </h2>
            <p className="mt-1 text-xs text-gray-400">
              Retrouvez les dernières opérations enregistrées.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-400">
                <tr>
                  <th className="px-6 py-4 font-semibold">Référence</th>
                  <th className="px-6 py-4 font-semibold">Produit</th>
                  <th className="px-6 py-4 font-semibold">Type</th>
                  <th className="px-6 py-4 font-semibold">Quantité</th>
                  <th className="px-6 py-4 font-semibold">
                    Origine / Destination
                  </th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {movements.map((movement) => (
                  <tr key={movement.id} className="hover:bg-blue-50/30">
                    <td className="px-6 py-4 text-sm font-semibold text-gray-600">
                      {movement.reference}
                    </td>

                    <td className="px-6 py-4 text-sm font-medium text-[#172554]">
                      {movement.produit}
                      <p className="mt-1 text-xs font-normal text-gray-400">
                        {movement.motif}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${movementColor(movement.type)}`}
                      >
                        {movement.type}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm font-bold text-[#172554]">
                      {movement.quantite}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {movement.origine}
                      <p className="mt-1 text-xs text-gray-400">
                        Vers : {movement.destination}
                      </p>
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-500">
                      {movement.date}
                    </td>
                  </tr>
                ))}

                {movements.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-12 text-center text-sm text-gray-400"
                    >
                      Aucun mouvement enregistré.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal mouvement */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#172554]/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 p-6">
              <div>
                <h2 className="text-xl font-bold text-[#172554]">
                  Enregistrer un mouvement
                </h2>
                <p className="mt-1 text-sm text-gray-400">
                  Renseignez les détails de l'opération.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-xl p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleMovement} className="space-y-5 p-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-600">
                  Type de mouvement
                </label>
                <select
                  value={form.type}
                  onChange={(e) => {
                    const type = e.target.value as Movement["type"];
                    setForm({
                      ...form,
                      type,
                      origine:
                        type === "Entrée" ? "Fournisseur" : "Entrepôt Central",
                    });
                  }}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="Entrée">Entrée / Arrivage</option>
                  <option value="Sortie">Sortie de stock</option>
                  <option value="Transfert">
                    Transfert entre établissements
                  </option>
                  <option value="Perte">Perte / Casse / Dommage</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-600">
                  Produit
                </label>
                <select
                  required
                  value={form.produit}
                  onChange={(e) =>
                    setForm({ ...form, produit: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                >
                  {productOptions.map((product) => (
                    <option key={product.reference} value={product.reference}>
                      {product.produit} ({product.reference})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-600">
                  Quantité
                </label>
                <input
                  required
                  min="1"
                  step="1"
                  type="number"
                  value={form.quantite}
                  onChange={(e) =>
                    setForm({ ...form, quantite: e.target.value })
                  }
                  placeholder="Ex : 20"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {form.type !== "Entrée" && (
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Établissement d'origine
                  </label>
                  <select
                    value={form.origine}
                    onChange={(e) =>
                      setForm({ ...form, origine: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    {establishments.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {(form.type === "Entrée" || form.type === "Transfert") && (
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    {form.type === "Entrée"
                      ? "Établissement de destination"
                      : "Établissement destinataire"}
                  </label>
                  <select
                    value={form.destination}
                    onChange={(e) =>
                      setForm({ ...form, destination: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    {establishments.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-600">
                  Motif / Commentaire
                </label>
                <textarea
                  value={form.motif}
                  onChange={(e) => setForm({ ...form, motif: e.target.value })}
                  rows={3}
                  placeholder="Précisez la raison de ce mouvement..."
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="rounded-xl bg-blue-50 p-4 text-xs leading-5 text-blue-700">
                Les quantités seront automatiquement actualisées après
                validation de l'opération.
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Annuler
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Valider le mouvement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
