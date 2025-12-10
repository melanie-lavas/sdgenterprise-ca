import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/dashboard/Customers";
import Quotes from "./pages/dashboard/Quotes";
import Invoices from "./pages/dashboard/Invoices";
import Services from "./pages/dashboard/Services";
import EmployeeHandbook from "./pages/dashboard/EmployeeHandbook";
import ManuelEmployes from "./pages/ManuelEmployes";
import GazonPage from "./pages/services/GazonPage";
import DeneigementPage from "./pages/services/DeneigementPage";
import TailleHaiesPage from "./pages/services/TailleHaiesPage";
import EmondagePage from "./pages/services/EmondagePage";
import GouttieresPage from "./pages/services/GouttieresPage";
import ZoneDesserviePage from "./pages/services/ZoneDesserviePage";
import AbattagePage from "./pages/services/AbattagePage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/manuel" element={<ManuelEmployes />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/customers" element={<Customers />} />
          <Route path="/dashboard/quotes" element={<Quotes />} />
          <Route path="/dashboard/invoices" element={<Invoices />} />
          <Route path="/dashboard/services" element={<Services />} />
          <Route path="/dashboard/handbook" element={<EmployeeHandbook />} />
          <Route path="/services/gazon" element={<GazonPage />} />
          <Route path="/services/deneigement" element={<DeneigementPage />} />
          <Route path="/services/taille-haies" element={<TailleHaiesPage />} />
          <Route path="/services/emondage" element={<EmondagePage />} />
          <Route path="/services/gouttieres" element={<GouttieresPage />} />
          <Route path="/zone-desservie" element={<ZoneDesserviePage />} />
          <Route path="/services/abattage" element={<AbattagePage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
