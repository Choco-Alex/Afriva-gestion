import { useMemo, useState } from "react";
import {
  Package,
  Plus,
  Search,
  Filter,
  MoreVertical,
  Pencil,
  Trash2,
  X,
  Boxes,
  AlertTriangle,
  ShoppingBasket,
  TrendingUp,
} from "lucide-react";

type Product = {
  id: number;
  reference: string;
  nom: string;
  categorie: string;
  prixAchat: number;
  prixVente: number;
  quantite: number;
  seuilAlerte: number;
  unite: string;
};

const initialProducts: Product[] = [
  {
    id: 1,
    reference: "PRD-001",
    nom: "Riz parfumé 25 kg",
    categorie: "Alimentation",
    prixAchat: 18500,
    prixVente: 22000,
    quantite: 45,
    seuilAlerte: 10,
    unite: "Sac",
  },
  {
    id: 2,
    reference: "PRD-002",
    nom: "Huile végétale 5 L",
    categorie: "Alimentation",
    prixAchat: 4200,
    prixVente: 5000,
    quantite: 5,
    seuilAlerte: 15,
    unite: "Bidon",
  },
  {
    id: 3,
    reference: "PRD-003",
    nom: "Savon liquide 1 L",
    categorie: "Hygiène",
    prixAchat: 1200,
    prixVente: 1800,
    quantite: 32,
    seuilAlerte: 10,
    unite: "Unité",
  },
  {
    id: 4,
    reference: "PRD-004",
    nom: "Sucre blanc 1 kg",
    categorie: "Alimentation",
    prixAchat: 650,
    prixVente: 850,
    quantite: 80,
    seuilAlerte: 20,
    unite: "Paquet",
  },
  {
    id: 5,
    reference: "PRD-005",
    nom: "Eau minérale 1,5 L",
    categorie: "Boissons",
    prixAchat: 250,
    prixVente: 400,
    quantite: 8,
    seuilAlerte: 24,
    unite: "Bouteille",
  },
  {
    id: 6,
    reference: "PRD-006",
    nom: "Lait en poudre 400 g",
    categorie: "Alimentation",
    prixAchat: 2800,
    prixVente: 3500,
    quantite: 28,
    seuilAlerte: 10,
    unite: "Boîte",
  },
  {
    id: 7,
    reference: "PRD-007",
    nom: "Détergent en poudre 1 kg",
    categorie: "Entretien",
    prixAchat: 900,
    prixVente: 1300,
    quantite: 0,
    seuilAlerte: 12,
    unite: "Paquet",
  },
];

const categories = [
  "Alimentation",
  "Boissons",
  "Hygiène",
  "Entretien",
  "Électronique",
  "Autres",
];

const formatFCFA = (value: number) =>
  new Intl.NumberFormat("fr-FR").format(value) + " FCFA";

export default function Produits() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Toutes");
  const [stockFilter, setStockFilter] = useState("Tous");
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [menuId, setMenuId] = useState<number | null>(null);

  const emptyForm = {
    nom: "",
    categorie: "Alimentation",
    prixAchat: "",
    prixVente: "",
    quantite: "",
    seuilAlerte: "",
    unite: "Unité",
  };

  const [form, setForm] = useState(emptyForm);

  const lowStockCount = products.filter(
    (product) =>
      product.quantite > 0 && product.quantite <= product.seuilAlerte,
  ).length;

  const outOfStockCount = products.filter(
    (product) => product.quantite === 0,
  ).length;

  const totalStockValue = products.reduce(
    (total, product) => total + product.quantite * product.prixAchat,
    0,
  );

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const searchMatch = [product.nom, product.reference, product.categorie]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const categoryMatch =
        categoryFilter === "Toutes" || product.categorie === categoryFilter;

      let stockMatch = true;

      if (stockFilter === "Disponible") {
        stockMatch = product.quantite > product.seuilAlerte;
      } else if (stockFilter === "Stock faible") {
        stockMatch =
          product.quantite > 0 && product.quantite <= product.seuilAlerte;
      } else if (stockFilter === "Rupture") {
        stockMatch = product.quantite === 0;
      }

      return searchMatch && categoryMatch && stockMatch;
    });
  }, [products, search, categoryFilter, stockFilter]);

  const openCreateModal = () => {
    setEditingProduct(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setForm({
      nom: product.nom,
      categorie: product.categorie,
      prixAchat: String(product.prixAchat),
      prixVente: String(product.prixVente),
      quantite: String(product.quantite),
      seuilAlerte: String(product.seuilAlerte),
      unite: product.unite,
    });
    setMenuId(null);
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const prixAchat = Number(form.prixAchat);
    const prixVente = Number(form.prixVente);
    const quantite = Number(form.quantite);
    const seuilAlerte = Number(form.seuilAlerte);

    if (
      !Number.isFinite(prixAchat) ||
      !Number.isFinite(prixVente) ||
      !Number.isFinite(quantite) ||
      !Number.isFinite(seuilAlerte) ||
      prixAchat < 0 ||
      prixVente < 0 ||
      quantite < 0 ||
      seuilAlerte < 0
    ) {
      return;
    }

    if (editingProduct) {
      setProducts((previous) =>
        previous.map((product) =>
          product.id === editingProduct.id
            ? {
                ...product,
                ...form,
                prixAchat,
                prixVente,
                quantite,
                seuilAlerte,
              }
            : product,
        ),
      );
    } else {
      const nextId = Math.max(0, ...products.map((product) => product.id)) + 1;

      const newProduct: Product = {
        id: nextId,
        reference: `PRD-${String(nextId).padStart(3, "0")}`,
        ...form,
        prixAchat,
        prixVente,
        quantite,
        seuilAlerte,
      };

      setProducts((previous) => [newProduct, ...previous]);
    }

    setShowModal(false);
    setForm(emptyForm);
  };

  const deleteProduct = (id: number) => {
    const confirmed = window.confirm(
      "Voulez-vous vraiment supprimer ce produit ?",
    );

    if (!confirmed) return;

    setProducts((previous) => previous.filter((product) => product.id !== id));
    setMenuId(null);
  };

  const getStockStatus = (product: Product) => {
    if (product.quantite === 0) {
      return {
        label: "Rupture",
        className: "bg-red-50 text-red-600",
        dot: "bg-red-500",
      };
    }

    if (product.quantite <= product.seuilAlerte) {
      return {
        label: "Stock faible",
        className: "bg-orange-50 text-orange-600",
        dot: "bg-orange-500",
      };
    }

    return {
      label: "Disponible",
      className: "bg-green-50 text-green-700",
      dot: "bg-green-500",
    };
  };

  return (
    <div className="space-y-7">
      {/* En-tête */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-gray-400">
            <span>Gestion commerciale</span>
            <span>/</span>
            <span className="text-blue-600">Produits</span>
          </div>

          <h1 className="text-2xl font-bold text-[#172554]">
            Gestion des produits
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Gérez votre catalogue, vos prix et vos disponibilités.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Ajouter un produit
        </button>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total des produits</p>
              <h2 className="mt-2 text-3xl font-bold text-[#172554]">
                {products.length}
              </h2>
            </div>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Package size={23} />
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-400">
            Références dans le catalogue
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Stock disponible</p>
              <h2 className="mt-2 text-3xl font-bold text-[#172554]">
                {products.reduce((sum, product) => sum + product.quantite, 0)}
              </h2>
            </div>
            <div className="rounded-xl bg-green-50 p-3 text-green-600">
              <Boxes size={23} />
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-400">
            Quantités toutes références confondues
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Stocks faibles</p>
              <h2 className="mt-2 text-3xl font-bold text-orange-600">
                {lowStockCount}
              </h2>
            </div>
            <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
              <AlertTriangle size={23} />
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-400">
            Produits sous le seuil d'alerte
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Valeur du stock</p>
              <h2 className="mt-2 text-xl font-bold text-[#172554]">
                {formatFCFA(totalStockValue)}
              </h2>
            </div>
            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
              <TrendingUp size={23} />
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-400">
            Évaluation au prix d'achat
          </p>
        </div>
      </div>

      {/* Alerte rupture */}
      {outOfStockCount > 0 && (
        <div className="flex items-center gap-3 rounded-xl border border-red-100 bg-red-50 p-4">
          <div className="rounded-lg bg-white p-2 text-red-500">
            <AlertTriangle size={20} />
          </div>
          <div>
            <p className="text-sm font-semibold text-red-700">
              Attention : {outOfStockCount} produit(s) en rupture de stock
            </p>
            <p className="mt-1 text-xs text-red-600">
              Pensez à réapprovisionner ces produits.
            </p>
          </div>
        </div>
      )}

      {/* Catalogue */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5">
          <div>
            <h2 className="font-bold text-[#172554]">Catalogue des produits</h2>
            <p className="mt-1 text-xs text-gray-400">
              Retrouvez et gérez toutes vos références commerciales.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher un produit, une référence..."
                className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500"
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Filter
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-2.5 pl-9 pr-8 text-sm text-gray-600 outline-none focus:border-blue-500 sm:w-48"
                >
                  <option value="Toutes">Toutes les catégories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <select
                value={stockFilter}
                onChange={(e) => setStockFilter(e.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600 outline-none focus:border-blue-500"
              >
                <option value="Tous">Tous les stocks</option>
                <option value="Disponible">Disponibles</option>
                <option value="Stock faible">Stocks faibles</option>
                <option value="Rupture">En rupture</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-400">
              <tr>
                <th className="px-6 py-4 font-semibold">Produit</th>
                <th className="px-6 py-4 font-semibold">Catégorie</th>
                <th className="px-6 py-4 font-semibold">Prix d'achat</th>
                <th className="px-6 py-4 font-semibold">Prix de vente</th>
                <th className="px-6 py-4 font-semibold">Quantité</th>
                <th className="px-6 py-4 font-semibold">État du stock</th>
                <th className="px-6 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredProducts.map((product) => {
                const status = getStockStatus(product);

                return (
                  <tr
                    key={product.id}
                    className="transition hover:bg-blue-50/30"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                          <ShoppingBasket size={21} />
                        </div>
                        <div>
                          <p className="font-semibold text-[#172554]">
                            {product.nom}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            {product.reference}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600">
                        {product.categorie}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {formatFCFA(product.prixAchat)}
                    </td>

                    <td className="px-6 py-4 text-sm font-semibold text-[#172554]">
                      {formatFCFA(product.prixVente)}
                    </td>

                    <td className="px-6 py-4">
                      <p className="text-sm font-semibold text-gray-700">
                        {product.quantite} {product.unite.toLowerCase()}(s)
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        Seuil : {product.seuilAlerte}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${status.className}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${status.dot}`}
                        />
                        {status.label}
                      </span>
                    </td>

                    <td className="relative px-6 py-4 text-right">
                      <button
                        onClick={() =>
                          setMenuId(menuId === product.id ? null : product.id)
                        }
                        className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                      >
                        <MoreVertical size={19} />
                      </button>

                      {menuId === product.id && (
                        <div className="absolute right-8 top-14 z-20 w-44 rounded-xl border border-gray-100 bg-white p-2 text-left shadow-xl">
                          <button
                            onClick={() => openEditModal(product)}
                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50"
                          >
                            <Pencil size={16} />
                            Modifier
                          </button>

                          <button
                            onClick={() => deleteProduct(product.id)}
                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={16} />
                            Supprimer
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}

              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-14 text-center">
                    <Package size={32} className="mx-auto text-gray-300" />
                    <p className="mt-3 text-sm font-semibold text-gray-600">
                      Aucun produit trouvé
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      Modifiez vos critères de recherche ou ajoutez un produit.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-6 py-4 text-xs text-gray-400">
          {filteredProducts.length} produit(s) affiché(s) sur {products.length}
        </div>
      </div>

      {/* Modal ajout / modification */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#172554]/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 p-6">
              <div>
                <h2 className="text-xl font-bold text-[#172554]">
                  {editingProduct ? "Modifier le produit" : "Nouveau produit"}
                </h2>
                <p className="mt-1 text-sm text-gray-400">
                  Complétez les informations du produit.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-xl p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Nom du produit *
                  </label>
                  <input
                    required
                    value={form.nom}
                    onChange={(e) => setForm({ ...form, nom: e.target.value })}
                    placeholder="Ex : Riz parfumé 25 kg"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Catégorie *
                  </label>
                  <select
                    value={form.categorie}
                    onChange={(e) =>
                      setForm({ ...form, categorie: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Unité de mesure *
                  </label>
                  <select
                    value={form.unite}
                    onChange={(e) =>
                      setForm({ ...form, unite: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="Unité">Unité</option>
                    <option value="Sac">Sac</option>
                    <option value="Carton">Carton</option>
                    <option value="Paquet">Paquet</option>
                    <option value="Bouteille">Bouteille</option>
                    <option value="Bidon">Bidon</option>
                    <option value="Boîte">Boîte</option>
                    <option value="Kg">Kilogramme</option>
                    <option value="Litre">Litre</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Prix d'achat (FCFA) *
                  </label>
                  <input
                    required
                    min="0"
                    type="number"
                    value={form.prixAchat}
                    onChange={(e) =>
                      setForm({ ...form, prixAchat: e.target.value })
                    }
                    placeholder="Ex : 5000"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Prix de vente (FCFA) *
                  </label>
                  <input
                    required
                    min="0"
                    type="number"
                    value={form.prixVente}
                    onChange={(e) =>
                      setForm({ ...form, prixVente: e.target.value })
                    }
                    placeholder="Ex : 6500"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Quantité initiale *
                  </label>
                  <input
                    required
                    min="0"
                    type="number"
                    value={form.quantite}
                    onChange={(e) =>
                      setForm({ ...form, quantite: e.target.value })
                    }
                    placeholder="Ex : 50"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Seuil d'alerte *
                  </label>
                  <input
                    required
                    min="0"
                    type="number"
                    value={form.seuilAlerte}
                    onChange={(e) =>
                      setForm({ ...form, seuilAlerte: e.target.value })
                    }
                    placeholder="Ex : 10"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-blue-50 p-4">
                <p className="text-xs leading-5 text-blue-700">
                  La référence du produit sera générée automatiquement lors de
                  sa création. Le seuil d'alerte permettra de détecter les
                  produits qui nécessitent un réapprovisionnement.
                </p>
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
                  {editingProduct
                    ? "Enregistrer les modifications"
                    : "Créer le produit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
