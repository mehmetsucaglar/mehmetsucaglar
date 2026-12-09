import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/use-auth";

// Giriş isteyen sayfaları sarar: token kontrolü bitmeden karar vermez.
export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) return <p className="sonuc" role="status">Yükleniyor…</p>;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
