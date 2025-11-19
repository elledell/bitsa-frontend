import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createEvent, getEventById, updateEvent, getAllEventTypes } from '../../api/eventService';
import Spinner from '../../components/common/Spinner';
import Toast from '../../components/common/Toast';
import styles from './AdminForm.module.css'; // We reuse the same CSS as the blog form

const initialFormState = {
  title: '',
  description: '',
  dateTime: '',
  location: '',
  eventTypeId: '', 
  maxAttendees: 0,
  featuredImage: '',
  isPublished: false,
  registrationRequired: true
};

const EventEditor = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [eventTypes, setEventTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [isNewEvent, setIsNewEvent] = useState(true);
  
  const { eventId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        // 1. Load Event Types for the dropdown
        const typesResponse = await getAllEventTypes();
        setEventTypes(typesResponse.data);

        // 2. If editing, load the event data
        if (eventId) {
          setIsNewEvent(false);
          setLoading(true);
          const response = await getEventById(eventId);
          const event = response.data;
          
          setFormData({
            title: event.title,
            description: event.description,
            // Format date for HTML input (YYYY-MM-DDTHH:MM)
            dateTime: event.dateTime ? event.dateTime.substring(0, 16) : '',
            location: event.location,
            eventTypeId: event.eventTypeId || (event.eventType ? event.eventType.id : ''),
            maxAttendees: event.maxAttendees || 0,
            featuredImage: event.featuredImage || '',
            isPublished: event.isPublished,
            registrationRequired: event.registrationRequired
          });
          setLoading(false);
        }
      } catch (err) {
        setToast({ message: 'Error loading data', type: 'error' });
        setLoading(false);
      }
    };
    loadData();
  }, [eventId]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Prepare data (convert numbers)
    const payload = {
        ...formData,
        eventTypeId: parseInt(formData.eventTypeId),
        maxAttendees: parseInt(formData.maxAttendees)
    };

    try {
      if (isNewEvent) {
        await createEvent(payload);
        setToast({ message: 'Event created!', type: 'success' });
        navigate('/admin/events');
      } else {
        await updateEvent(eventId, payload);
        setToast({ message: 'Event updated!', type: 'success' });
        navigate('/admin/events');
      }
    } catch (err) {
      setToast({ message: 'Error saving event.', type: 'error' });
      setLoading(false);
    }
  };

  if (loading && !isNewEvent) return <Spinner />;

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <h1>{isNewEvent ? 'Create New Event' : 'Edit Event'}</h1>
      
      <form onSubmit={handleSubmit} className={styles.adminFormContainer}>
        <div className={styles.formGroup}>
          <label>Event Title *</label>
          <input type="text" name="title" value={formData.title} onChange={handleChange} required />
        </div>

        <div className={styles.formGroup}>
          <label>Description *</label>
          <textarea name="description" rows="4" value={formData.description} onChange={handleChange} required className={styles.plainTextarea} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className={styles.formGroup}>
            <label>Date & Time *</label>
            <input type="datetime-local" name="dateTime" value={formData.dateTime} onChange={handleChange} required />
            </div>

            <div className={styles.formGroup}>
            <label>Location *</label>
            <input type="text" name="location" value={formData.location} onChange={handleChange} required />
            </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className={styles.formGroup}>
            <label>Event Type *</label>
            <select name="eventTypeId" value={formData.eventTypeId} onChange={handleChange} required>
                <option value="">Select Type</option>
                {eventTypes.map(type => (
                <option key={type.id} value={type.id}>{type.name}</option>
                ))}
            </select>
            </div>

            <div className={styles.formGroup}>
            <label>Max Attendees (0 for unlimited)</label>
            <input type="number" name="maxAttendees" value={formData.maxAttendees} onChange={handleChange} />
            </div>
        </div>

        <div className={styles.formGroup}>
          <label>Image URL</label>
          <input type="text" name="featuredImage" value={formData.featuredImage} onChange={handleChange} placeholder="https://..." />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.checkboxLabel}>
            <input type="checkbox" name="isPublished" checked={formData.isPublished} onChange={handleChange} />
            Publish Now
          </label>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Save Event'}
        </button>
      </form>
    </div>
  );
};

export default EventEditor;