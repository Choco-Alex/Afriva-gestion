import { useMemo, useState } from "react";
import {
  Users,
  UserPlus,
  Search,
  Pencil,
  Trash2,
  X,
  Phone,
  Mail,
  Store,
  CalendarDays,
  ShieldCheck,
  UserCheck,
  UserX,
  Eye,
} from "lucide-react";

type EmployeeStatus = "Actif" | "Inactif" | "En congé";

type Employee = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  shop: string;
  hireDate: string;
  status: EmployeeStatus;
};

const roles = [
  "Administrateur",
  "Gérant",
  "Caissier",
  "Gestionnaire de stock",
  "Responsable financier",
  "Préparateur de commandes",
];

const shops = ["Akwa", "Bonamoussadi", "Bépanda", "Entrepôt central"];

const initialEmployees: Employee[] = [
  {
    id: 1,
    firstName: "Jean",
    lastName: "Mbarga",
    email: "jean.mbarga@tchokos.cm",
    phone: "+237 690 12 34 56",
    position: "Administrateur",
    shop: "Akwa",
    hireDate: "2024-02-12",
    status: "Actif",
  },
  {
    id: 2,
    firstName: "Marie",
    lastName: "Ngo",
    email: "marie.ngo@tchokos.cm",
    phone: "+237 677 45 67 89",
    position: "Gérant",
    shop: "Bonamoussadi",
    hireDate: "2024-05-20",
    status: "Actif",
  },
  {
    id: 3,
    firstName: "Paul",
    lastName: "Tchoumi",
    email: "paul.tchoumi@tchokos.cm",
    phone: "+237 699 22 11 00",
    position: "Caissier",
    shop: "Akwa",
    hireDate: "2025-01-15",
    status: "Actif",
  },
  {
    id: 4,
    firstName: "Sandra",
    lastName: "Fopa",
    email: "sandra.fopa@tchokos.cm",
    phone: "+237 655 33 44 55",
    position: "Gestionnaire de stock",
    shop: "Entrepôt central",
    hireDate: "2025-03-08",
    status: "En congé",
  },
  {
    id: 5,
    firstName: "David",
    lastName: "Mouelle",
    email: "david.mouelle@tchokos.cm",
    phone: "+237 681 77 88 99",
    position: "Responsable financier",
    shop: "Bépanda",
    hireDate: "2025-06-10",
    status: "Actif",
  },
  {
    id: 6,
    firstName: "Estelle",
    lastName: "Kamga",
    email: "estelle.kamga@tchokos.cm",
    phone: "+237 694 55 66 77",
    position: "Caissier",
    shop: "Bonamoussadi",
    hireDate: "2025-08-01",
    status: "Inactif",
  },
];

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  position: "Caissier",
  shop: "Akwa",
  hireDate: new Date().toISOString().slice(0, 10),
  status: "Actif" as EmployeeStatus,
};

export default function Personnel() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tous");
  const [shopFilter, setShopFilter] = useState("Toutes");
  const [roleFilter, setRoleFilter] = useState("Tous");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null,
  );
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [form, setForm] = useState(emptyForm);

  const activeCount = employees.filter((e) => e.status === "Actif").length;
  const inactiveCount = employees.filter((e) => e.status !== "Actif").length;
  const representedShops = new Set(employees.map((e) => e.shop)).size;

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const fullName =
        `${employee.firstName} ${employee.lastName}`.toLowerCase();
      const matchesSearch =
        fullName.includes(search.toLowerCase()) ||
        employee.email.toLowerCase().includes(search.toLowerCase()) ||
        employee.phone.includes(search) ||
        employee.position.toLowerCase().includes(search.toLowerCase());

      return (
        matchesSearch &&
        (statusFilter === "Tous" || employee.status === statusFilter) &&
        (shopFilter === "Toutes" || employee.shop === shopFilter) &&
        (roleFilter === "Tous" || employee.position === roleFilter)
      );
    });
  }, [employees, search, statusFilter, shopFilter, roleFilter]);

  const openCreateModal = () => {
    setEditingEmployee(null);
    setForm({ ...emptyForm });
    setModalOpen(true);
  };

  const openEditModal = (employee: Employee) => {
    setEditingEmployee(employee);
    setForm({
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email,
      phone: employee.phone,
      position: employee.position,
      shop: employee.shop,
      hireDate: employee.hireDate,
      status: employee.status,
    });
    setModalOpen(true);
  };

  const saveEmployee = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (editingEmployee) {
      setEmployees((current) =>
        current.map((employee) =>
          employee.id === editingEmployee.id
            ? { ...employee, ...form }
            : employee,
        ),
      );
    } else {
      setEmployees((current) => [
        {
          id: Date.now(),
          ...form,
        },
        ...current,
      ]);
    }

    setModalOpen(false);
  };

  const deleteEmployee = (employee: Employee) => {
    if (
      window.confirm(
        `Voulez-vous vraiment supprimer ${employee.firstName} ${employee.lastName} ?`,
      )
    ) {
      setEmployees((current) =>
        current.filter((item) => item.id !== employee.id),
      );
      if (selectedEmployee?.id === employee.id) {
        setSelectedEmployee(null);
      }
    }
  };

  const toggleStatus = (employee: Employee) => {
    setEmployees((current) =>
      current.map((item) =>
        item.id === employee.id
          ? {
              ...item,
              status: item.status === "Actif" ? "Inactif" : "Actif",
            }
          : item,
      ),
    );
    setSelectedEmployee(null);
  };

  const formatDate = (date: string) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("fr-FR");

  const statusStyle = (status: EmployeeStatus) => {
    if (status === "Actif") return "bg-emerald-50 text-emerald-700";
    if (status === "En congé") return "bg-amber-50 text-amber-700";
    return "bg-slate-100 text-slate-600";
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#172554]">
            Gestion du personnel
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Gérez les employés, leurs fonctions et leurs affectations.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <UserPlus size={18} />
          Ajouter un employé
        </button>
      </div>

      <div className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        <strong>Mode démonstration :</strong> les employés affichés sont des
        données fictives. Les modifications restent locales dans cette page.
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total employés",
            value: employees.length,
            icon: Users,
            color: "bg-blue-50 text-blue-600",
          },
          {
            label: "Employés actifs",
            value: activeCount,
            icon: UserCheck,
            color: "bg-emerald-50 text-emerald-600",
          },
          {
            label: "Inactifs / en congé",
            value: inactiveCount,
            icon: UserX,
            color: "bg-amber-50 text-amber-600",
          },
          {
            label: "Sites représentés",
            value: representedShops,
            icon: Store,
            color: "bg-violet-50 text-violet-600",
          },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <p className="mt-2 text-2xl font-bold text-[#172554]">
                    {stat.value}
                  </p>
                </div>
                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div className="mb-5 flex flex-col gap-4 xl:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un employé, téléphone, fonction..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <select
            value={shopFilter}
            onChange={(e) => setShopFilter(e.target.value)}
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="Toutes">Toutes les boutiques</option>
            {shops.map((shop) => (
              <option key={shop} value={shop}>
                {shop}
              </option>
            ))}
          </select>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="Tous">Toutes les fonctions</option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="Tous">Tous les statuts</option>
            <option value="Actif">Actif</option>
            <option value="Inactif">Inactif</option>
            <option value="En congé">En congé</option>
          </select>
        </div>

        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-[#172554]">Liste des employés</h2>
          <span className="text-sm text-slate-500">
            {filteredEmployees.length} résultat(s)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
                <th className="px-4 py-4 font-semibold">Employé</th>
                <th className="px-4 py-4 font-semibold">Fonction</th>
                <th className="px-4 py-4 font-semibold">Affectation</th>
                <th className="px-4 py-4 font-semibold">Date d'embauche</th>
                <th className="px-4 py-4 font-semibold">Statut</th>
                <th className="px-4 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((employee) => (
                <tr
                  key={employee.id}
                  className="border-b border-slate-50 transition hover:bg-slate-50/70"
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                        {employee.firstName[0]}
                        {employee.lastName[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-[#172554]">
                          {employee.firstName} {employee.lastName}
                        </p>
                        <p className="text-xs text-slate-500">
                          {employee.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">
                    {employee.position}
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">
                    {employee.shop}
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">
                    {formatDate(employee.hireDate)}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle(employee.status)}`}
                    >
                      {employee.status}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex justify-end gap-1">
                      <button
                        onClick={() => setSelectedEmployee(employee)}
                        title="Voir les détails"
                        className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={17} />
                      </button>
                      <button
                        onClick={() => openEditModal(employee)}
                        title="Modifier"
                        className="rounded-lg p-2 text-slate-500 hover:bg-amber-50 hover:text-amber-600"
                      >
                        <Pencil size={17} />
                      </button>
                      <button
                        onClick={() => deleteEmployee(employee)}
                        title="Supprimer"
                        className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-12 text-center text-sm text-slate-500"
                  >
                    Aucun employé ne correspond à votre recherche.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
          <div className="my-8 w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-[#172554]">
                  {editingEmployee ? "Modifier l'employé" : "Nouvel employé"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Renseignez les informations du membre du personnel.
                </p>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveEmployee} className="space-y-5 p-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Prénom
                  </label>
                  <input
                    required
                    value={form.firstName}
                    onChange={(e) =>
                      setForm({ ...form, firstName: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    placeholder="Prénom"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Nom
                  </label>
                  <input
                    required
                    value={form.lastName}
                    onChange={(e) =>
                      setForm({ ...form, lastName: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    placeholder="Nom"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Adresse e-mail
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    placeholder="nom@exemple.cm"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Téléphone
                  </label>
                  <input
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    placeholder="+237 ..."
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Fonction / rôle
                  </label>
                  <select
                    value={form.position}
                    onChange={(e) =>
                      setForm({ ...form, position: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    {roles.map((role) => (
                      <option key={role}>{role}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Boutique / site
                  </label>
                  <select
                    value={form.shop}
                    onChange={(e) => setForm({ ...form, shop: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    {shops.map((shop) => (
                      <option key={shop}>{shop}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Date d'embauche
                  </label>
                  <input
                    type="date"
                    required
                    value={form.hireDate}
                    onChange={(e) =>
                      setForm({ ...form, hireDate: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Statut
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        status: e.target.value as EmployeeStatus,
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    <option>Actif</option>
                    <option>Inactif</option>
                    <option>En congé</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  {editingEmployee ? "Enregistrer" : "Ajouter l'employé"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-6">
              <h2 className="text-lg font-bold text-[#172554]">
                Fiche employé
              </h2>
              <button
                onClick={() => setSelectedEmployee(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-xl font-bold text-blue-700">
                  {selectedEmployee.firstName[0]}
                  {selectedEmployee.lastName[0]}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#172554]">
                    {selectedEmployee.firstName} {selectedEmployee.lastName}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {selectedEmployee.position}
                  </p>
                  <span
                    className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(selectedEmployee.status)}`}
                  >
                    {selectedEmployee.status}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-4 rounded-xl bg-slate-50 p-4 text-sm">
                <p className="flex items-center gap-3 text-slate-600">
                  <Mail size={17} className="text-blue-600" />
                  {selectedEmployee.email || "Aucune adresse e-mail"}
                </p>
                <p className="flex items-center gap-3 text-slate-600">
                  <Phone size={17} className="text-blue-600" />
                  {selectedEmployee.phone}
                </p>
                <p className="flex items-center gap-3 text-slate-600">
                  <Store size={17} className="text-blue-600" />
                  {selectedEmployee.shop}
                </p>
                <p className="flex items-center gap-3 text-slate-600">
                  <CalendarDays size={17} className="text-blue-600" />
                  Embauché(e) le {formatDate(selectedEmployee.hireDate)}
                </p>
                <p className="flex items-center gap-3 text-slate-600">
                  <ShieldCheck size={17} className="text-blue-600" />
                  Rôle : {selectedEmployee.position}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <button
                  onClick={() => {
                    openEditModal(selectedEmployee);
                    setSelectedEmployee(null);
                  }}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Modifier
                </button>
                <button
                  onClick={() => toggleStatus(selectedEmployee)}
                  className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  {selectedEmployee.status === "Actif"
                    ? "Désactiver"
                    : "Activer"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
