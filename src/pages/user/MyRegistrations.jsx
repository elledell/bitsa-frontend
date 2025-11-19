import React, { useState, useEffect } from 'react';
import { getUserRegistrations } from '../../api/eventService';
import Spinner from '../../components/common/Spinner';

const MyRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRegistrations = async () => {
      try {
        // This endpoint requires a user to be logged in.
        // The AuthContext token is sent automatically by apiClient.
        const response = await getUserRegistrations();
        setRegistrations(response.data); // Data is List<EventRegistration>
      } catch (err) {
        setError('Failed to fetch your registrations.');
      } finally {
        setLoading(false);
      }
    };
    fetchRegistrations();
  }, []);

  if (loading) return <Spinner />;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      <h1>My Event Registrations</h1>
      {registrations.length > 0 ? (
        <ul>
          {registrations.map((reg) => (
            <li key={reg.id}>
              {/* You'll need to update your backend DTO */}
              {/* to include event details here */}
              <p>Registration ID: {reg.id}</p>
              <p>Status: {reg.attendanceStatus}</p>
              <p>Registered on: {new Date(reg.registrationDate).toLocaleDateString()}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>You are not registered for any upcoming events.</p>
      )}
    </div>
  );
};

export default MyRegistrations;