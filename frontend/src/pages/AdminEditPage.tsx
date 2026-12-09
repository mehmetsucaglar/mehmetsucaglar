import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import { getEventById } from "../api/event-service";
import EventForm from "../components/forms/EventForm";
import { useAuth } from "../context/use-auth";
import { useEvents } from "../context/use-events";
import type { CampusEvent } from "../types/campus-event";
import { apiToInput } from "../utils/format-date";

export default function AdminEditPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { updateEvent } = useEvents();
  const navigate = useNavigate();

  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Adres elle yazılarak da açılabilir; etkinlik id ile API'den istenir.
  useEffect(() => {
    if (!id) return;

    let ignore = false;
    setLoading(true);
    setError("");
    setEvent(null);

    getEventById(id)
      .then((found) => {
        if (!ignore) setEvent(found);
      })
      .catch((err) => {
        if (!ignore) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) return <p className="sonuc" role="status">Yükleniyor…</p>;

  if (error || !event) {
    return (
      <>
        <p className="mesaj mesaj-hata" role="alert">{error || "Kayıt bulunamadı."}</p>
        <p>
          <Link className="buton" to="/admin">← Yönetime dön</Link>
        </p>
      </>
    );
  }

  // Sahibi değilse form yerine mesaj göster.
  if (user === null || user._id !== event.owner) {
    return (
      <>
        <p className="mesaj mesaj-hata" role="alert">Bu etkinlik size ait değil.</p>
        <p>
          <Link className="buton" to="/admin">← Yönetime dön</Link>
        </p>
      </>
    );
  }

  return (
    <>
      <h2 className="bolum-baslik">Etkinlik Güncelle</h2>
      <EventForm
        key={event._id}
        initialData={{
          title: event.title,
          category: event.category,
          date: apiToInput(event.date), // tarih kutusu YYYY-AA-GG ister
          time: event.time,
          location: event.location,
          capacity: String(event.capacity),
          description: event.description,
        }}
        submitText="Güncelle"
        onSubmit={async (data) => {
          await updateEvent(event._id, data);
          navigate("/admin");
        }}
      />
    </>
  );
}
