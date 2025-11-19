import React from 'react';
import { Link } from 'react-router-dom';
import styles from './EventCard.module.css';

/**
 * A reusable card component to display an event summary.
 * @param {object} props
 * @param {object} props.event - The EventResponse DTO object from your API
 */
const EventCard = ({ event }) => {
  if (!event) return null;

  // Format the date
  const eventDate = new Date(event.dateTime).toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <article className={styles.eventCard}>
      <Link to={`/events/${event.slug}`} className={styles.cardImageLink}>
        <img
          src={event.featuredImage || 'https://via.placeholder.com/400x200'}
          alt={event.title}
          className={styles.cardImage}
        />
        <span className={styles.cardCategory}>{event.eventTypeName}</span>
      </Link>
      
      <div className={styles.cardContent}>
        <span className={styles.cardDate}>{eventDate}</span>
        <h2 className={styles.cardTitle}>
          <Link to={`/events/${event.slug}`}>{event.title}</Link>
        </h2>
        <p className={styles.cardLocation}>{event.location}</p>
        
        <div className={styles.cardFooter}>
          {event.isFull ? (
            <span className={styles.cardFull}>Event Full</span>
          ) : (
            <span className={styles.cardSeats}>
              {event.availableSeats} seats left
            </span>
          )}
          <Link to={`/events/${event.slug}`} className={styles.cardDetailsLink}>
            Details
          </Link>
        </div>
      </div>
    </article>
  );
};

export default EventCard;