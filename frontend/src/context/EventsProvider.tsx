import { useEffect, useState, type ReactNode } from "react";
import * as eventApi from "../api/event-service";
import { getErrorMessage } from "../api/client";
import type { CampusEvent, EventBody, EventFormData } from "../types/campus-event";
import { inputToApi } from "../utils/format-date";
import { EventsContext } from "./events-context";

// Form verisini API'nin beklediği gövdeye çevirir: kontenjan sayı, tarih GG-AA-YYYY.
// owner eklenmez; sahibini backend token'dan belirler.
function toBody(data: EventFormData): EventBody {
  return {
    title: data.title.trim(),
    category: data.category as EventBody["category"], // form doğrulandıktan sonra boş olamaz
    date: inputToApi(data.date),
    time: data.time,
    location: data.location.trim(),
    capacity: Number(data.capacity),
    description: data.description.trim(),
  };
}

export default function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Uygulama ilk açılınca liste API'den gelir.
  useEffect(() => {
    let ignore = false;
    eventApi
      .getEvents()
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
  }, []);

  // Önce API, sonra state: istek başarısız olursa ekran değişmez.
  async function addEvent(data: EventFormData) {
    const created = await eventApi.createEvent(toBody(data));
    setEvents((prev) => [...prev, created]);
  }

  async function updateEvent(id: string, data: EventFormData) {
    const updated = await eventApi.updateEvent(id, toBody(data));
    setEvents((prev) => prev.map((e) => (e._id === id ? updated : e)));
  }

  async function deleteEvent(id: string) {
    await eventApi.deleteEvent(id);
    setEvents((prev) => prev.filter((e) => e._id !== id));
  }

  return (
    <EventsContext.Provider value={{ events, loading, error, addEvent, updateEvent, deleteEvent }}>
      {children}
    </EventsContext.Provider>
  );
}
