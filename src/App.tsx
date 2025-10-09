import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import GazonPage from "./pages/services/GazonPage";
import DeneigementPage from "./pages/services/DeneigementPage";
import TailleHaiesPage from "./pages/services/TailleHaiesPage";
import EmondagePage from "./pages/services/EmondagePage";
import GouttieresPage from "./pages/services/GouttieresPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services/gazon" element={<GazonPage />} />
          <Route path="/services/deneigement" element={<DeneigementPage />} />
          <Route path="/services/taille-haies" element={<TailleHaiesPage />} />
          <Route path="/services/emondage" element={<EmondagePage />} />
          <Route path="/services/gouttieres" element={<GouttieresPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
