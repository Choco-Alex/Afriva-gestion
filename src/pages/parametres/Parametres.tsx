import { useState } from "react";
import {
  Building2,
  Store,
  Bell,
  ShieldCheck,
  SlidersHorizontal,
  Save,
  Upload,
  Mail,
  Phone,
  MapPin,
  Globe,
  Lock,
  Eye,
  EyeOff,
  Check,
//   CreditCard,
  FileText,
  Package,
  ShoppingCart,
  Wallet,
} from "lucide-react";

type Section =
  | "entreprise"
  | "commercial"
  | "notifications"
  | "preferences"
  | "securite";

export default function Parametres() {
  const [activeSection, setActiveSection] = useState<Section>("entreprise");

  const [company, setCompany] = useState({
    name: "TCHOKOS Plus",
    phone: "+237 6XX XXX XXX",
    email: "contact@tchokosplus.com",
    address: "Douala, Cameroun",
    website: "www.tchokosplus.com",
    description: "Solution de gestion commerciale, financière et de stock.",
  });

  const [commercial, setCommercial] = useState({
    currency: "FCFA",
    tax: "19.25",
    invoicePrefix: "TCH",
    invoiceStart: "0001",
    lowStock: "10",
  });

  const [preferences, setPreferences] = useState({
    language: "Français",
    dateFormat: "DD/MM/YYYY",
    theme: "Clair",
    compactMode: false,
  });

  const [notifications, setNotifications] = useState({
    stock: true,
    sales: true,
    orders: true,
    payments: true,
    email: false,
    browser: true,
  });

  const [passwords, setPasswords] = useState({
    current: "",
    newPassword: "",
    confirmation: "",
  });

  const [showPasswords, setShowPasswords] = useState(false);
  const [saved, setSaved] = useState(false);

  const sections = [
    {
      id: "entreprise" as Section,
      label: "Entreprise",
      description: "Informations générales",
      icon: Building2,
    },
    {
      id: "commercial" as Section,
      label: "Paramètres commerciaux",
      description: "Devise, taxes et factures",
      icon: Store,
    },
    {
      id: "notifications" as Section,
      label: "Notifications",
      description: "Alertes et communications",
      icon: Bell,
    },
    {
      id: "preferences" as Section,
      label: "Préférences",
      description: "Langue et affichage",
      icon: SlidersHorizontal,
    },
    {
      id: "securite" as Section,
      label: "Sécurité",
      description: "Mot de passe et protection",
      icon: ShieldCheck,
    },
  ];

  const handleSave = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 3000);
  };

  const updateCompany = (field: keyof typeof company, value: string) => {
    setCompany((previous) => ({ ...previous, [field]: value }));
  };

  const updateCommercial = (field: keyof typeof commercial, value: string) => {
    setCommercial((previous) => ({ ...previous, [field]: value }));
  };

  const toggleNotification = (field: keyof typeof notifications) => {
    setNotifications((previous) => ({
      ...previous,
      [field]: !previous[field],
    }));
  };

  const updatePassword = (field: keyof typeof passwords, value: string) => {
    setPasswords((previous) => ({ ...previous, [field]: value }));
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelClass = "mb-2 block text-sm font-semibold text-slate-700";

  const renderCompany = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#172554]">
          Informations de l'entreprise
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Gérez les informations principales de votre organisation.
        </p>
      </div>

      <div className="flex flex-col gap-5 rounded-2xl bg-slate-50 p-5 sm:flex-row sm:items-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#172554] text-2xl font-bold text-white">
          TP
        </div>
        <div>
          <p className="font-semibold text-[#172554]">Logo de l'entreprise</p>
          <p className="mt-1 text-xs text-slate-500">
            Format PNG ou JPG recommandé. Fonction d'import à connecter.
          </p>
          <button
            type="button"
            onClick={() =>
              window.alert(
                "L'import du logo sera activé dans une prochaine version.",
              )
            }
            className="mt-3 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
          >
            <Upload size={16} />
            Ajouter un logo
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label className={labelClass}>Nom de l'entreprise</label>
          <input
            className={inputClass}
            value={company.name}
            onChange={(e) => updateCompany("name", e.target.value)}
            placeholder="Nom de l'entreprise"
          />
        </div>

        <div>
          <label className={labelClass}>Téléphone</label>
          <div className="relative">
            <Phone
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              className={`${inputClass} pl-10`}
              value={company.phone}
              onChange={(e) => updateCompany("phone", e.target.value)}
              placeholder="+237..."
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Adresse email</label>
          <div className="relative">
            <Mail
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="email"
              className={`${inputClass} pl-10`}
              value={company.email}
              onChange={(e) => updateCompany("email", e.target.value)}
              placeholder="contact@entreprise.com"
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Site web</label>
          <div className="relative">
            <Globe
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              className={`${inputClass} pl-10`}
              value={company.website}
              onChange={(e) => updateCompany("website", e.target.value)}
              placeholder="www.entreprise.com"
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <label className={labelClass}>Adresse physique</label>
          <div className="relative">
            <MapPin
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              className={`${inputClass} pl-10`}
              value={company.address}
              onChange={(e) => updateCompany("address", e.target.value)}
              placeholder="Ville, pays..."
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <label className={labelClass}>Description de l'entreprise</label>
          <textarea
            rows={4}
            className={inputClass}
            value={company.description}
            onChange={(e) => updateCompany("description", e.target.value)}
            placeholder="Présentez votre activité..."
          />
        </div>
      </div>
    </div>
  );

  const renderCommercial = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#172554]">
          Paramètres commerciaux
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Configurez les règles de facturation et de gestion commerciale.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label className={labelClass}>Devise principale</label>
          <select
            className={inputClass}
            value={commercial.currency}
            onChange={(e) => updateCommercial("currency", e.target.value)}
          >
            <option value="FCFA">Franc CFA (FCFA)</option>
            <option value="EUR">Euro (EUR)</option>
            <option value="USD">Dollar américain (USD)</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>TVA (%)</label>
          <input
            type="number"
            min="0"
            max="100"
            className={inputClass}
            value={commercial.tax}
            onChange={(e) => updateCommercial("tax", e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass}>Préfixe des factures</label>
          <input
            className={inputClass}
            value={commercial.invoicePrefix}
            onChange={(e) => updateCommercial("invoicePrefix", e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass}>Prochain numéro de facture</label>
          <input
            className={inputClass}
            value={commercial.invoiceStart}
            onChange={(e) => updateCommercial("invoiceStart", e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass}>Seuil d'alerte de stock</label>
          <input
            type="number"
            min="0"
            className={inputClass}
            value={commercial.lowStock}
            onChange={(e) => updateCommercial("lowStock", e.target.value)}
          />
          <p className="mt-1 text-xs text-slate-400">
            Quantité minimale avant déclenchement d'une alerte.
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-amber-100 bg-amber-50 p-4">
        <div className="flex items-start gap-3">
          <FileText className="mt-0.5 text-amber-600" size={20} />
          <div>
            <p className="font-semibold text-amber-800">
              Informations de facturation
            </p>
            <p className="mt-1 text-sm text-amber-700">
              Ces paramètres serviront à personnaliser les factures et reçus
              lorsque le système de gestion sera connecté au backend.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderNotifications = () => {
    const items = [
      {
        key: "stock" as const,
        title: "Alertes de stock",
        description:
          "Être averti lorsque les produits atteignent le seuil minimum.",
        icon: Package,
      },
      {
        key: "sales" as const,
        title: "Notifications de ventes",
        description: "Recevoir une alerte lors d'une nouvelle vente.",
        icon: ShoppingCart,
      },
      {
        key: "orders" as const,
        title: "Suivi des commandes",
        description:
          "Être informé des nouvelles commandes et changements de statut.",
        icon: FileText,
      },
      {
        key: "payments" as const,
        title: "Notifications de paiement",
        description: "Suivre les paiements reçus et les paiements en attente.",
        icon: Wallet,
      },
    ];

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-bold text-[#172554]">
            Gestion des notifications
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Choisissez les événements pour lesquels vous souhaitez recevoir des
            alertes.
          </p>
        </div>

        <div className="divide-y divide-slate-100">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.key}
                className="flex items-center justify-between gap-4 py-5"
              >
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-[#172554]">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleNotification(item.key)}
                  aria-label={`Activer ou désactiver ${item.title}`}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    notifications[item.key] ? "bg-blue-600" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${
                      notifications[item.key] ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl bg-slate-50 p-5">
          <h3 className="font-semibold text-[#172554]">
            Canaux de notification
          </h3>

          {[
            { key: "email" as const, label: "Notifications par email" },
            { key: "browser" as const, label: "Notifications du navigateur" },
          ].map((item) => (
            <label
              key={item.key}
              className="mt-4 flex cursor-pointer items-center justify-between gap-3 text-sm text-slate-600"
            >
              {item.label}
              <input
                type="checkbox"
                checked={notifications[item.key]}
                onChange={() => toggleNotification(item.key)}
                className="h-4 w-4 accent-blue-600"
              />
            </label>
          ))}
        </div>
      </div>
    );
  };

  const renderPreferences = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#172554]">
          Préférences générales
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Personnalisez votre expérience d'utilisation.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label className={labelClass}>Langue de l'application</label>
          <select
            className={inputClass}
            value={preferences.language}
            onChange={(e) =>
              setPreferences((prev) => ({ ...prev, language: e.target.value }))
            }
          >
            <option>Français</option>
            <option>English</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Format de date</label>
          <select
            className={inputClass}
            value={preferences.dateFormat}
            onChange={(e) =>
              setPreferences((prev) => ({
                ...prev,
                dateFormat: e.target.value,
              }))
            }
          >
            <option>DD/MM/YYYY</option>
            <option>MM/DD/YYYY</option>
            <option>YYYY-MM-DD</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>Apparence</label>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {["Clair", "Sombre"].map((theme) => (
            <button
              key={theme}
              type="button"
              onClick={() => setPreferences((prev) => ({ ...prev, theme }))}
              className={`rounded-xl border-2 p-4 text-left transition ${
                preferences.theme === theme
                  ? "border-blue-600 bg-blue-50"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <div
                className={`mb-3 h-12 rounded-lg border ${
                  theme === "Clair"
                    ? "border-slate-200 bg-white"
                    : "border-slate-700 bg-[#172554]"
                }`}
              />
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#172554]">
                  {theme}
                </span>
                {preferences.theme === theme && (
                  <Check size={18} className="text-blue-600" />
                )}
              </div>
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-slate-400">
          Le changement de thème sera appliqué globalement lors d'une prochaine
          étape.
        </p>
      </div>

      <label className="flex cursor-pointer items-center justify-between rounded-xl bg-slate-50 p-4">
        <div>
          <p className="font-semibold text-[#172554]">Mode compact</p>
          <p className="mt-1 text-sm text-slate-500">
            Réduire les espacements dans les tableaux et les listes.
          </p>
        </div>
        <input
          type="checkbox"
          checked={preferences.compactMode}
          onChange={(e) =>
            setPreferences((prev) => ({
              ...prev,
              compactMode: e.target.checked,
            }))
          }
          className="h-4 w-4 accent-blue-600"
        />
      </label>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#172554]">Sécurité du compte</h2>
        <p className="mt-1 text-sm text-slate-500">
          Gérez les paramètres de protection de votre compte administrateur.
        </p>
      </div>

      <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-blue-600" size={22} />
          <div>
            <p className="font-semibold text-blue-900">Protection du compte</p>
            <p className="mt-1 text-sm text-blue-700">
              La gestion réelle des mots de passe sera assurée par Laravel lors
              de l'intégration du backend.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className={labelClass}>Mot de passe actuel</label>
          <div className="relative">
            <Lock
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type={showPasswords ? "text" : "password"}
              value={passwords.current}
              onChange={(e) => updatePassword("current", e.target.value)}
              className={`${inputClass} pl-10 pr-12`}
              placeholder="Mot de passe actuel"
            />
            <button
              type="button"
              onClick={() => setShowPasswords(!showPasswords)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            >
              {showPasswords ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div>
          <label className={labelClass}>Nouveau mot de passe</label>
          <input
            type={showPasswords ? "text" : "password"}
            value={passwords.newPassword}
            onChange={(e) => updatePassword("newPassword", e.target.value)}
            className={inputClass}
            placeholder="Nouveau mot de passe"
          />
        </div>

        <div>
          <label className={labelClass}>
            Confirmer le nouveau mot de passe
          </label>
          <input
            type={showPasswords ? "text" : "password"}
            value={passwords.confirmation}
            onChange={(e) => updatePassword("confirmation", e.target.value)}
            className={inputClass}
            placeholder="Confirmer le mot de passe"
          />
        </div>

        <button
          type="button"
          onClick={() => {
            if (
              !passwords.current ||
              !passwords.newPassword ||
              !passwords.confirmation
            ) {
              window.alert("Veuillez remplir tous les champs.");
              return;
            }
            if (passwords.newPassword !== passwords.confirmation) {
              window.alert(
                "Les deux nouveaux mots de passe ne correspondent pas.",
              );
              return;
            }
            window.alert(
              "La modification réelle du mot de passe sera disponible après connexion au backend Laravel.",
            );
          }}
          className="rounded-xl border border-blue-200 px-4 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-50"
        >
          Mettre à jour le mot de passe
        </button>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case "entreprise":
        return renderCompany();
      case "commercial":
        return renderCommercial();
      case "notifications":
        return renderNotifications();
      case "preferences":
        return renderPreferences();
      case "securite":
        return renderSecurity();
      default:
        return renderCompany();
    }
  };

  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-2xl font-bold text-[#172554]">Paramètres</h1>
        <p className="mt-1 text-sm text-slate-500">
          Configurez TCHOKOS Plus selon les besoins de votre entreprise.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-4">
        <aside className="rounded-2xl border border-slate-100 bg-white p-3 shadow-sm">
          <p className="px-3 pb-3 pt-2 text-xs font-bold uppercase tracking-wider text-slate-400">
            Configuration
          </p>

          <div className="space-y-1">
            {sections.map((section) => {
              const Icon = section.icon;
              const active = activeSection === section.id;

              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => setActiveSection(section.id)}
                  className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Icon size={19} />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{section.label}</p>
                    <p className="mt-0.5 text-xs opacity-70">
                      {section.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7 lg:col-span-3">
          {renderContent()}

          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
            <p className="text-xs text-slate-400">
              Les modifications sont actuellement conservées dans l'état de la
              page.
            </p>

            <button
              type="button"
              onClick={handleSave}
              className={`flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition ${
                saved ? "bg-emerald-600" : "bg-[#2563EB] hover:bg-blue-700"
              }`}
            >
              {saved ? <Check size={17} /> : <Save size={17} />}
              {saved
                ? "Modifications enregistrées"
                : "Enregistrer les modifications"}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
