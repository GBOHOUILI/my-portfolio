import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import CVPage from "./pages/CVPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

export const ROUTER_BASENAME = import.meta.env.BASE_URL.replace(/\/$/, "");

// Router-agnostic shell: wrapped by BrowserRouter in the browser and by
// StaticRouter at build time (src/entry-server.tsx) for prerendering.
export const AppShell = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/cv" element={<CVPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </TooltipProvider>
  </QueryClientProvider>
);

const App = () => (
  <BrowserRouter basename={ROUTER_BASENAME}>
    <AppShell />
  </BrowserRouter>
);

export default App;
