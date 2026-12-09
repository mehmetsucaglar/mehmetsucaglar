import { useEffect, useState, type ReactNode } from "react";
import * as authApi from "../api/auth-service";
import { getStatus, TOKEN_KEY } from "../api/client";
import type { User } from "../types/user";
import { AuthContext } from "./auth-context";

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // Token varsa /auth/me cevabı gelene kadar "yükleniyor" say.
  const [loading, setLoading] = useState<boolean>(() => localStorage.getItem(TOKEN_KEY) !== null);

  // Uygulama açılınca: token varsa kullanıcıyı geri yükle.
  useEffect(() => {
    if (localStorage.getItem(TOKEN_KEY) === null) return;

    let ignore = false;
    authApi
      .getCurrentUser()
      .then((me) => {
        if (!ignore) setUser(me);
      })
      .catch((err) => {
        // 401: token'ın süresi dolmuş ya da geçersiz -> sil
        if (getStatus(err) === 401) localStorage.removeItem(TOKEN_KEY);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  async function login(email: string, password: string) {
    const result = await authApi.login(email, password);
    localStorage.setItem(TOKEN_KEY, result.token);
    setUser(result.user);
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>;
}
