import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getEventBySlug, registerForEvent } from '../../api/eventService';
import { useAuth } from '../../hooks/useAuth';
import Spinner from '../../components/common/Spinner';
import styles from './DetailPage.module.css'; // A reusable style for details

const EventDetailPage = () => {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [regError, setRegError] = useState(null);
  const [regSuccess, setRegSuccess] = useState(false);
  
  const { slug } = useParams(); // Gets 'slug' from the URL
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvent = async () => {
      setLoading(true);
      setError(null);
      try {
        // Calls /api/events/{slug}
        const response = await getEventBySlug(slug);
        setEvent(response.data); // Data is the single EventResponse
      } catch (err) {
        setError('Event not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [slug]);

  const handleRegister = async () => {
    if (!user) {
      navigate('/login'); // Redirect to login if not authenticated
      return;
    }

    setRegError(null);
    setRegSuccess(false);

    try {
      // Calls /api/events/{eventId}/register
      const response = await registerForEvent(event.id);
      if (response.data.success) {
        setRegSuccess(true);
        // Optionally, re-fetch event data to update available seats
        // fetchEvent(); 
      }
    } catch (err) {
      setRegError(err.response?.data?.message || 'Registration failed.');
    }
  };

  if (loading) return <Spinner fullPage={true} />;
  if (error) return <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>;
  if (!event) return null;

  // Format the date
  const eventDate = new Date(event.dateTime).toLocaleString('en-US', {
    dateStyle: 'full',
    timeStyle: 'short',
  });

  return (
    <div className={styles.detailPage}>
      <img 
        src={event.featuredImage || 'https://via.placeholder.com/1200x400'} 
        alt={event.title} 
        className={styles.detailHeaderImage} 
      />
      <div className={styles.detailContainer}>
        <div className={styles.detailMain}>
          <h1 className={styles.detailTitle}>{event.title}</h1>
          {/* This renders the HTML from your 'description' field */}
          <div 
            className={styles.detailContent}
            dangerouslySetInnerHTML={{ __html: event.description }} 
          />
        </div>

        <aside className={styles.detailSidebar}>
          <div className={styles.sidebarBox}>
            <h3>Event Details</h3>
            <ul>
              <li><strong>Date:</strong> {eventDate}</li>
              <li><strong>Location:</strong> {event.location}</li>
              <li><strong>Type:</strong> {event.eventTypeName}</li>
              <li><strong>Organizer:</strong> {event.creatorName}</li>
            </ul>
          </div>
          
          <div className={styles.sidebarBox}>
            <h3>Register</h3>
            {regSuccess ? (
              <p style={{ color: 'green' }}>Successfully registered!</p>
            ) : (
              <>
                <p>
                  {event.availableSeats !== null 
                    ? `${event.availableSeats} seats remaining.` 
                    : 'Plenty of space available.'}
                </p>
                <button 
                  className={styles.registerButton} 
                  onClick={handleRegister}
                  disabled={!event.isRegistrationOpen || event.isFull}
                >
                  {event.isFull ? 'Event Full' : 'Register Now'}
                </button>
                {regError && <p style={{ color: 'red', marginTop: '1rem' }}>{regError}</p>}
              </>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default EventDetailPage;