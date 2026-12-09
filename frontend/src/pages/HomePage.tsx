import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import { getUpcomingEvents } from "../api/event-service";
import EventList from "../components/events/EventList";
import type { CampusEvent } from "../types/campus-event";

export default function HomePage() {
  const [upcoming, setUpcoming] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Yaklaşan etkinlikler /events/upcoming'ten gelir.
  useEffect(() => {
    let ignore = false;
    getUpcomingEvents()
      .then((list) => {
        if (!ignore) setUpcoming(list.slice(0, 2));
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
  }, []);

  return (
    <>
      <h2 className="bolum-baslik">Yaklaşan 2 Etkinlik</h2>
      {loading ? (
        <p className="sonuc" role="status">Yükleniyor…</p>
      ) : error ? (
        <p className="mesaj mesaj-hata" role="alert">{error}</p>
      ) : (
        <EventList events={upcoming} emptyText="Henüz etkinlik yok." />
      )}
      <p>
        <Link className="buton" to="/events">
          Tüm etkinlikleri gör
        </Link>
      </p>
    </>
  );
}
