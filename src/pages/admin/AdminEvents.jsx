import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAllEventsAdmin, deleteEvent } from '../../api/eventService';
import Spinner from '../../components/common/Spinner';
import Toast from '../../components/common/Toast';

const AdminEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const response = await getAllEventsAdmin(); 
      setEvents(response.data);
    } catch (err) {
      console.error("Error fetching events", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this event?')) {
      try {
        await deleteEvent(id);
        setToast({ message: 'Event deleted', type: 'success' });
        fetchEvents();
      } catch (err) {
        setToast({ message: 'Failed to delete', type: 'error' });
      }
    }
  };

  if (loading) return <Spinner />;

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Manage Events</h1>
        <Link 
          to="/admin/events/new" 
          style={{ background: '#2563EB', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '4px', textDecoration: 'none', fontWeight: '500' }}
        >
          + Create New Event
        </Link>
      </div>

      <table style={{ width: '100%', background: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f9fafb', textAlign: 'left' }}>
            <th style={{ padding: '1rem' }}>Title</th>
            <th style={{ padding: '1rem' }}>Type</th>
            <th style={{ padding: '1rem' }}>Date</th>
            <th style={{ padding: '1rem' }}>Location</th>
            <th style={{ padding: '1rem' }}>Status</th>
            <th style={{ padding: '1rem' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {events.length > 0 ? (
            events.map((event) => (
              <tr key={event.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '1rem', fontWeight: 'bold' }}>{event.title}</td>
                <td style={{ padding: '1rem' }}>{event.eventTypeName}</td>
                <td style={{ padding: '1rem' }}>{new Date(event.dateTime).toLocaleDateString()}</td>
                <td style={{ padding: '1rem' }}>{event.location}</td>
                <td style={{ padding: '1rem' }}>
                  {event.isPublished ? 
                    <span style={{ color: 'green', background: '#def7ec', padding: '2px 8px', borderRadius: '10px', fontSize: '0.8rem' }}>Published</span> : 
                    <span style={{ color: 'gray', background: '#f3f4f6', padding: '2px 8px', borderRadius: '10px', fontSize: '0.8rem' }}>Draft</span>
                  }
                </td>
                <td style={{ padding: '1rem' }}>
                   <button onClick={() => navigate(`/admin/events/edit/${event.id}`)} style={{ marginRight: '0.5rem', padding: '0.5rem', cursor: 'pointer', border: '1px solid #ddd', borderRadius: '4px' }}>Edit</button>
                   <button onClick={() => handleDelete(event.id)} style={{ color: 'red', padding: '0.5rem', cursor: 'pointer', border: '1px solid #fecaca', borderRadius: '4px', background: '#fef2f2' }}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
                No events found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminEvents;