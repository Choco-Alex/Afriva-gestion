import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "./components/layout/AdminLayout";
import Dashboard from "./pages/dashboard/Dashboard";
import Boutiques from "./pages/boutiques/Boutiques";
import Produits from "./pages/produits/Produits";
import Stocks from "./pages/stocks/Stocks";
import Ventes from "./pages/ventes/Ventes";
import Commandes from "./pages/commandes/Commandes";
import Clients from "./pages/clients/Clients";
import Fournisseurs from "./pages/fournisseurs/Fournisseurs";
import Finances from "./pages/finances/Finances";
import Personnel from "./pages/personnel/Personnel";
import Rapports from "./pages/rapports/Rapports";
import Parametres from "./pages/parametres/Parametres";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/boutiques" element={<Boutiques />} />
          <Route path="/produits" element={<Produits />} />
          <Route path="/stocks" element={<Stocks />} />
          <Route path="/ventes" element={<Ventes />} />
          <Route path="/commandes" element={<Commandes />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/fournisseurs" element={<Fournisseurs />} />
          <Route path="/finances" element={<Finances />} />
          <Route path="/personnel" element={<Personnel />} />
          <Route path="/rapports" element={<Rapports />} />
          <Route path="/parametres" element={<Parametres />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
