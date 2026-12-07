import { useMemo, useState } from "react";
import {
  Store,
  Warehouse,
  Plus,
  Search,
  MapPin,
  Users,
  MoreVertical,
  Eye,
  Pencil,
  Power,
  X,
  CheckCircle2,
  Building2,
} from "lucide-react";

type Boutique = {
  id: number;
  nom: string;
  code: string;
  ville: string;
  adresse: string;
  responsable: string;
  telephone: string;
  chiffreAffaires: number;
  statut: "Active" | "Inactive";
  type: "Boutique" | "Entrepôt";
};

const initialBoutiques: Boutique[] = [
  {
    id: 1,
    nom: "Boutique Akwa",
    code: "BOUT-001",
    ville: "Douala",
    adresse: "Boulevard de la Liberté, Akwa",
    responsable: "Jean Mbarga",
    telephone: "+237 690 12 34 56",
    chiffreAffaires: 3250000,
    statut: "Active",
    type: "Boutique",
  },
  {
    id: 2,
    nom: "Boutique Bonamoussadi",
    code: "BOUT-002",
    ville: "Douala",
    adresse: "Carrefour Maetur, Bonamoussadi",
    responsable: "Marie Ngo",
    telephone: "+237 677 45 67 89",
    chiffreAffaires: 2180000,
    statut: "Active",
    type: "Boutique",
  },
  {
    id: 3,
    nom: "Boutique Bépanda",
    code: "BOUT-003",
    ville: "Douala",
    adresse: "Rue des Palmiers, Bépanda",
    responsable: "Paul Tchoumi",
    telephone: "+237 699 23 45 67",
    chiffreAffaires: 1750000,
    statut: "Active",
    type: "Boutique",
  },
  {
    id: 4,
    nom: "Entrepôt Central",
    code: "ENT-001",
    ville: "Douala",
    adresse: "Zone industrielle de Bassa",
    responsable: "Alex Nguemo",
    telephone: "+237 655 89 12 34",
    chiffreAffaires: 0,
    statut: "Active",
    type: "Entrepôt",
  },
];

const formatFCFA = (value: number) =>
  new Intl.NumberFormat("fr-FR").format(value) + " FCFA";

export default function Boutiques() {
  const [boutiques, setBoutiques] = useState(initialBoutiques);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Toutes");
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState<Boutique | null>(null);
  const [menuId, setMenuId] = useState<number | null>(null);

  const [form, setForm] = useState({
    nom: "",
    ville: "",
    adresse: "",
    responsable: "",
    telephone: "",
    type: "Boutique" as "Boutique" | "Entrepôt",
  });

  const filteredBoutiques = useMemo(() => {
    return boutiques.filter((item) => {
      const matchesSearch = [item.nom, item.code, item.ville, item.responsable]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "Toutes" || item.statut === filter || item.type === filter;

      return matchesSearch && matchesFilter;
    });
  }, [boutiques, search, filter]);

  const activeCount = boutiques.filter(
    (item) => item.statut === "Active",
  ).length;

  const storeCount = boutiques.filter(
    (item) => item.type === "Boutique",
  ).length;

  const warehouseCount = boutiques.filter(
    (item) => item.type === "Entrepôt",
  ).length;

  const totalRevenue = boutiques.reduce(
    (sum, item) => sum + item.chiffreAffaires,
    0,
  );

  const openCreateModal = () => {
    setSelected(null);
    setForm({
      nom: "",
      ville: "",
      adresse: "",
      responsable: "",
      telephone: "",
      type: "Boutique",
    });
    setShowModal(true);
  };

  const openEditModal = (item: Boutique) => {
    setSelected(item);
    setForm({
      nom: item.nom,
      ville: item.ville,
      adresse: item.adresse,
      responsable: item.responsable,
      telephone: item.telephone,
      type: item.type,
    });
    setMenuId(null);
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (selected) {
      setBoutiques((previous) =>
        previous.map((item) =>
          item.id === selected.id ? { ...item, ...form } : item,
        ),
      );
    } else {
      const nextId = Math.max(0, ...boutiques.map((item) => item.id)) + 1;

      const newItem: Boutique = {
        id: nextId,
        ...form,
        code:
          form.type === "Boutique"
            ? `BOUT-${String(nextId).padStart(3, "0")}`
            : `ENT-${String(nextId).padStart(3, "0")}`,
        chiffreAffaires: 0,
        statut: "Active",
      };

      setBoutiques((previous) => [newItem, ...previous]);
    }

    setShowModal(false);
  };

  const toggleStatus = (id: number) => {
    setBoutiques((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              statut: item.statut === "Active" ? "Inactive" : "Active",
            }
          : item,
      ),
    );
    setMenuId(null);
  };

  return (
    <div className="space-y-7">
      {/* En-tête */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-gray-400">
            <span>Administration</span>
            <span>/</span>
            <span className="text-blue-600">Boutiques</span>
          </div>

          <h1 className="text-2xl font-bold text-[#172554]">
            Boutiques & Entrepôts
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Gérez l'ensemble de votre réseau commercial.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Ajouter un établissement
        </button>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Établissements",
            value: boutiques.length,
            icon: Building2,
            color: "bg-blue-50 text-blue-600",
            description: "Total du réseau",
          },
          {
            title: "Boutiques",
            value: storeCount,
            icon: Store,
            color: "bg-orange-50 text-orange-600",
            description: "Points de vente",
          },
          {
            title: "Entrepôts",
            value: warehouseCount,
            icon: Warehouse,
            color: "bg-purple-50 text-purple-600",
            description: "Centres de stockage",
          },
          {
            title: "Établissements actifs",
            value: activeCount,
            icon: CheckCircle2,
            color: "bg-green-50 text-green-600",
            description: "Actuellement opérationnels",
          },
        ].map((stat) => (
          <div
            key={stat.title}
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  {stat.title}
                </p>
                <h2 className="mt-2 text-3xl font-bold text-[#172554]">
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

      {/* Chiffre d'affaires global */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#172554] p-6 text-white sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-blue-200">
            <Store size={17} />
            Performance du réseau
          </div>
          <p className="mt-3 text-3xl font-bold">{formatFCFA(totalRevenue)}</p>
          <p className="mt-1 text-sm text-blue-200">
            Chiffre d'affaires cumulé des boutiques (données de démonstration)
          </p>
        </div>
        <div className="rounded-xl bg-white/10 p-4">
          <Building2 size={34} className="text-orange-400" />
        </div>
      </div>

      {/* Tableau */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-bold text-[#172554]">
              Liste des établissements
            </h2>
            <p className="mt-1 text-xs text-gray-400">
              Consultez et gérez vos boutiques et entrepôts.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher..."
                className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 sm:w-56"
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600 outline-none focus:border-blue-500"
            >
              <option value="Toutes">Tous les établissements</option>
              <option value="Boutique">Boutiques</option>
              <option value="Entrepôt">Entrepôts</option>
              <option value="Active">Actifs</option>
              <option value="Inactive">Inactifs</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-400">
              <tr>
                <th className="px-6 py-4 font-semibold">Établissement</th>
                <th className="px-6 py-4 font-semibold">Responsable</th>
                <th className="px-6 py-4 font-semibold">Localisation</th>
                <th className="px-6 py-4 font-semibold">Chiffre d'affaires</th>
                <th className="px-6 py-4 font-semibold">Statut</th>
                <th className="px-6 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredBoutiques.map((item) => (
                <tr key={item.id} className="transition hover:bg-blue-50/30">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                        {item.type === "Boutique" ? (
                          <Store size={19} />
                        ) : (
                          <Warehouse size={19} />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-[#172554]">
                          {item.nom}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {item.code} · {item.type}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-50 text-xs font-bold text-orange-600">
                        {item.responsable
                          .split(" ")
                          .map((word) => word[0])
                          .join("")
                          .slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-700">
                          {item.responsable}
                        </p>
                        <p className="text-xs text-gray-400">
                          {item.telephone}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin size={15} className="text-gray-400" />
                      {item.ville}
                    </div>
                    <p className="mt-1 pl-5 text-xs text-gray-400">
                      {item.adresse}
                    </p>
                  </td>

                  <td className="px-6 py-4">
                    <span className="text-sm font-semibold text-[#172554]">
                      {formatFCFA(item.chiffreAffaires)}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                        item.statut === "Active"
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          item.statut === "Active"
                            ? "bg-green-500"
                            : "bg-gray-400"
                        }`}
                      />
                      {item.statut}
                    </span>
                  </td>

                  <td className="relative px-6 py-4 text-right">
                    <button
                      onClick={() =>
                        setMenuId(menuId === item.id ? null : item.id)
                      }
                      className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                    >
                      <MoreVertical size={19} />
                    </button>

                    {menuId === item.id && (
                      <div className="absolute right-8 top-14 z-20 w-48 rounded-xl border border-gray-100 bg-white p-2 text-left shadow-xl">
                        <button
                          onClick={() => {
                            setSelected(item);
                            setMenuId(null);
                          }}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50"
                        >
                          <Eye size={16} /> Voir les détails
                        </button>
                        <button
                          onClick={() => openEditModal(item)}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50"
                        >
                          <Pencil size={16} /> Modifier
                        </button>
                        <button
                          onClick={() => toggleStatus(item.id)}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-orange-600 hover:bg-orange-50"
                        >
                          <Power size={16} />
                          {item.statut === "Active" ? "Désactiver" : "Activer"}
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}

              {filteredBoutiques.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <Store size={30} className="mx-auto text-gray-300" />
                    <p className="mt-3 text-sm font-medium text-gray-600">
                      Aucun établissement trouvé
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      Essayez une autre recherche.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-6 py-4 text-xs text-gray-400">
          {filteredBoutiques.length} établissement(s) affiché(s)
        </div>
      </div>

      {/* Formulaire d'ajout / modification */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#172554]/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 p-6">
              <div>
                <h2 className="text-xl font-bold text-[#172554]">
                  {selected
                    ? "Modifier l'établissement"
                    : "Nouvel établissement"}
                </h2>
                <p className="mt-1 text-sm text-gray-400">
                  Renseignez les informations de votre établissement.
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
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-600">
                  Type d'établissement
                </label>
                <select
                  value={form.type}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      type: e.target.value as "Boutique" | "Entrepôt",
                    })
                  }
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="Boutique">Boutique</option>
                  <option value="Entrepôt">Entrepôt</option>
                </select>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Nom de l'établissement *
                  </label>
                  <input
                    required
                    value={form.nom}
                    onChange={(e) => setForm({ ...form, nom: e.target.value })}
                    placeholder="Ex : Boutique Akwa"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Ville *
                  </label>
                  <input
                    required
                    value={form.ville}
                    onChange={(e) =>
                      setForm({ ...form, ville: e.target.value })
                    }
                    placeholder="Ex : Douala"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Adresse complète *
                  </label>
                  <input
                    required
                    value={form.adresse}
                    onChange={(e) =>
                      setForm({ ...form, adresse: e.target.value })
                    }
                    placeholder="Quartier, rue, repère..."
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Responsable *
                  </label>
                  <input
                    required
                    value={form.responsable}
                    onChange={(e) =>
                      setForm({ ...form, responsable: e.target.value })
                    }
                    placeholder="Nom du responsable"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Téléphone *
                  </label>
                  <input
                    required
                    value={form.telephone}
                    onChange={(e) =>
                      setForm({ ...form, telephone: e.target.value })
                    }
                    placeholder="+237 6XX XX XX XX"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>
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
                  {selected
                    ? "Enregistrer les modifications"
                    : "Créer l'établissement"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Détails */}
      {selected && !showModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#172554]/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  {selected.type === "Boutique" ? (
                    <Store size={24} />
                  ) : (
                    <Warehouse size={24} />
                  )}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#172554]">
                    {selected.nom}
                  </h2>
                  <p className="text-xs text-gray-400">{selected.code}</p>
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <MapPin size={18} className="text-blue-500" />
                {selected.adresse}, {selected.ville}
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Users size={18} className="text-blue-500" />
                Responsable : {selected.responsable}
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Building2 size={18} className="text-blue-500" />
                Téléphone : {selected.telephone}
              </div>
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs text-gray-400">Chiffre d'affaires</p>
                <p className="mt-1 text-xl font-bold text-[#172554]">
                  {formatFCFA(selected.chiffreAffaires)}
                </p>
              </div>
            </div>

            <button
              onClick={() => setSelected(null)}
              className="mt-6 w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
