import React, { useState, useEffect } from 'react';
import { getAllUpcomingEvents } from '../../api/eventService';
import Spinner from '../../components/common/Spinner';
import EventCard from '../../components/events/EventCard'; // We will create this
import styles from './ListingPage.module.css'; // A reusable style for grids

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setLoading(true);
    setError(null);
    try {
      // Calls /api/events (getAllUpcomingEvents)
      const response = await getAllUpcomingEvents();
      setEvents(response.data); // Data is List<EventResponse>
    } catch (err) {
      setError('Failed to fetch events.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Spinner />;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div className={styles.pageContainer}>
      <div className={styles.pageHeader}>
        <h1>Upcoming Events</h1>
        <p>Check out our workshops, meetings, and competitions.</p>
      </div>

      <div className={styles.grid}>
        {events.length > 0 ? (
          events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))
        ) : (
          <p>There are no upcoming events scheduled at this time.</p>
        )}
      </div>
    </div>
  );
};

export default EventsPage;