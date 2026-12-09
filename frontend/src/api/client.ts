import axios, { isAxiosError } from "axios";

export const TOKEN_KEY = "token";

// Bütün istekler bu tek istemciden geçer. Adres yalnızca .env'den (VITE_API_BASE_URL) gelir.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

// Her istekten hemen önce çalışır: token varsa Authorization başlığına yazar.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Hatadan HTTP durum kodunu çıkarır; sunucuya hiç ulaşılamadıysa undefined döner.
export function getStatus(err: unknown): number | undefined {
  return isAxiosError(err) ? err.response?.status : undefined;
}

// Yakalanan hatayı kullanıcıya gösterilecek tek bir cümleye çevirir.
export function getErrorMessage(err: unknown): string {
  if (!isAxiosError(err)) return "Beklenmeyen bir hata oluştu.";
  if (!err.response) return "Sunucuya ulaşılamadı.";

  const { status, data } = err.response;
  if (status === 401) return "Giriş yapmalısınız.";
  if (status === 403) return "Bu etkinlik size ait değil.";
  if (status === 404) return "Kayıt bulunamadı.";

  const message = (data as { error?: { message?: unknown } } | undefined)?.error?.message;
  return typeof message === "string" ? message : "Beklenmeyen bir hata oluştu.";
}
