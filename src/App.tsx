/**
 * Organiza las rutas y los proveedores comunes de consultas, avisos, idioma y sesión. La protección de pantallas complementa, pero no reemplaza, las reglas de acceso de la base de datos.
 */

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import Auth from "./pages/Auth.tsx";
import Master from "./pages/Master.tsx";
import { AuthProvider, useAuth } from "@/hooks/useAuth";

const queryClient = new QueryClient();

/**
 * Protege una pantalla: espera sesión y roles, conserva invitaciones pendientes y redirige al acceso o a la consola si falta el permiso de instructor. Devuelve children cuando se cumplen las condiciones; los permisos de datos siguen comprobándose en el servicio.
 */
function Protected({ children, instructor }: { children: JSX.Element; instructor?: boolean }) {
  const { user, loading, isInstructor, rolesReady } = useAuth();
  const location = useLocation();
  if (location.search.includes("unit=")) localStorage.setItem("tcm.pending", location.search);
  if (loading || (instructor && user && !rolesReady)) return <div className="min-h-screen bg-background" />;
  if (!user) return <Navigate to="/auth" replace />;
  if (instructor && !isInstructor) return <Navigate to="/" replace />;
  return children;
}

/**
 * Devuelve el árbol principal con proveedores comunes y rutas. La ruta /master exige instructor y las direcciones desconocidas muestran NotFound.
 */
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/auth" element={<Auth />} />
            <Route path="/" element={<Protected><Index /></Protected>} />
            <Route path="/master" element={<Protected instructor><Master /></Protected>} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
