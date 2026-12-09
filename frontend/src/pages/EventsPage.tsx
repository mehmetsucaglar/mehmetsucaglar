import { useEffect, useState } from "react";
import { getErrorMessage } from "../api/client";
import { getEvents } from "../api/event-service";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";
import type { CampusEvent, Category } from "../types/campus-event";

export default function EventsPage() {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchText, setSearchText] = useState("");
  const [search, setSearch] = useState(""); // yazma durunca API'ye giden değer
  const [category, setCategory] = useState<Category | "">("");

  // Her tuşta değil, yazmayı bıraktıktan 300 ms sonra arama yapılır.
  useEffect(() => {
    const timer = setTimeout(() => setSearch(searchText), 300);
    return () => clearTimeout(timer);
  }, [searchText]);

  // Arama ya da kategori değişince liste yeniden API'den istenir; süzmeyi backend yapar.
  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");

    getEvents({ search, category })
      .then((list) => {
        if (!ignore) setEvents(list);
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
  }, [search, category]);

  const filtering = search.trim() !== "" || category !== "";

  return (
    <>
      <EventFilter
        searchText={searchText}
        category={category}
        onSearchChange={setSearchText}
        onCategoryChange={setCategory}
      />
      {loading ? (
        <p className="sonuc" role="status">Yükleniyor…</p>
      ) : error ? (
        <p className="mesaj mesaj-hata" role="alert">{error}</p>
      ) : (
        <>
          {events.length > 0 && <p className="sonuc">{events.length} etkinlik listeleniyor.</p>}
          <EventList
            events={events}
            emptyText={filtering ? "Aramanıza uygun etkinlik bulunamadı." : "Henüz etkinlik yok."}
          />
        </>
      )}
    </>
  );
}
