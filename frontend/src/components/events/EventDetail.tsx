import { Link } from "react-router-dom";
import { useAuth } from "../../context/use-auth";
import type { CampusEvent } from "../../types/campus-event";
import { formatDate } from "../../utils/format";
import { isoDateTime } from "../../utils/format-date";

interface EventDetailProps {
  event: CampusEvent;
}

export default function EventDetail({ event }: EventDetailProps) {
  const { user } = useAuth();
  const isOwner = user !== null && user._id === event.owner;

  return (
    <article className="detay">
      <div className="detay-ust">
        {event.image && (
          <figure>
            <img src={event.image} alt={`${event.title} afişi`} />
            <figcaption>{event.title} afişi</figcaption>
          </figure>
        )}
        <section className="kunye">
          <h2>Etkinlik Künyesi</h2>
          <dl>
            <dt>Tarih</dt>
            <dd>
              <time dateTime={isoDateTime(event.date, event.time)}>
                {formatDate(event.date)}
                {event.time && `, ${event.time}`}
              </time>
            </dd>
            <dt>Yer</dt>
            <dd>{event.location}</dd>
            <dt>Kategori</dt>
            <dd>{event.category}</dd>
            <dt>Kontenjan</dt>
            <dd>{event.capacity} kişi</dd>
          </dl>
        </section>
      </div>

      <h2>Açıklama</h2>
      <p>{event.description}</p>

      <p className="form-butonlar">
        <Link className="buton" to="/events">
          ← Listeye dön
        </Link>
        {isOwner && (
          <Link className="buton" to={`/admin/${event._id}/edit`}>
            Bu etkinliği güncelle
          </Link>
        )}
      </p>
    </article>
  );
}
