import { useState } from "react";
import { Link } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import { useAuth } from "../context/use-auth";
import { useEvents } from "../context/use-events";
import { formatDate } from "../utils/format";

export default function AdminPage() {
  const { events, loading, error, deleteEvent } = useEvents();
  const { user } = useAuth();
  const [actionError, setActionError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(id: string, title: string) {
    // Silmeden önce onay iste; "İptal" denirse hiçbir şey olmaz.
    if (!window.confirm(`"${title}" silinsin mi?`)) return;

    setActionError("");
    setDeletingId(id);
    try {
      await deleteEvent(id); // önce API, sonra state
    } catch (err) {
      setActionError(getErrorMessage(err)); // 403 -> "Bu etkinlik size ait değil."
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <>
      <p>
        <Link className="buton" to="/admin/new">
          + Yeni etkinlik
        </Link>
      </p>

      {actionError && (
        <p className="mesaj mesaj-hata" role="alert">
          {actionError}
        </p>
      )}

      {loading ? (
        <p className="sonuc" role="status">Yükleniyor…</p>
      ) : error ? (
        <p className="mesaj mesaj-hata" role="alert">{error}</p>
      ) : events.length === 0 ? (
        <p className="sonuc">Henüz etkinlik yok.</p>
      ) : (
        <table className="tablo">
          <thead>
            <tr>
              <th>Etkinlik</th>
              <th>Tarih</th>
              <th>Kategori</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event._id}>
                <td data-baslik="Etkinlik">{event.title}</td>
                <td data-baslik="Tarih">{formatDate(event.date)}</td>
                <td data-baslik="Kategori">{event.category}</td>
                <td className="islemler">
                  {/* Düzenle ve Sil yalnızca etkinliğin sahibine görünür */}
                  {user !== null && user._id === event.owner && (
                    <>
                      <Link className="buton" to={`/admin/${event._id}/edit`}>
                        Düzenle
                      </Link>
                      <button
                        type="button"
                        className="buton buton-sil"
                        disabled={deletingId === event._id}
                        onClick={() => handleDelete(event._id, event.title)}
                      >
                        Sil
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
