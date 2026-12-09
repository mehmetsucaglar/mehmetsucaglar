import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import { getEventById } from "../api/event-service";
import EventDetail from "../components/events/EventDetail";
import type { CampusEvent } from "../types/campus-event";

export default function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Detay listeden bulunmaz; sayfa kendi verisini id ile ister.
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
          <Link className="buton" to="/events">← Listeye dön</Link>
        </p>
      </>
    );
  }

  return <EventDetail event={event} />;
}
