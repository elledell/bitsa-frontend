import React, { useState, useEffect } from 'react';
import { getAllMessages, deleteMessage, markMessageAsRead } from '../../api/adminContactService';
import Spinner from '../../components/common/Spinner';
import Modal from '../../components/common/Modal'; // <-- Import Modal

const AdminContacts = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null); // <-- State for the modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const response = await getAllMessages();
      setMessages(response.data);
    } catch (err) {
      console.error("Failed to fetch messages", err);
    } finally {
      setLoading(false);
    }
  };

  const handleView = async (message) => {
    setSelectedMessage(message); // Set the data for the modal
    setIsModalOpen(true); // Open the modal

    // Optional: Mark as read automatically when viewed
    if (!message.isRead) {
      try {
        await markMessageAsRead(message.id);
        fetchMessages(); // Refresh list to update status to "Read"
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      try {
        await deleteMessage(id);
        fetchMessages();
        setIsModalOpen(false); // Close modal if open
      } catch (err) {
        alert('Failed to delete message.');
      }
    }
  };

  if (loading) return <Spinner />;

  return (
    <div>
      <h1>Contact Messages</h1>

      <table style={{ width: '100%', marginTop: '1rem', borderCollapse: 'collapse', background: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <thead>
          <tr style={{ background: '#f9fafb', textAlign: 'left' }}>
            <th style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>From</th>
            <th style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>Subject</th>
            <th style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>Date</th>
            <th style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>Status</th>
            <th style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {messages.length > 0 ? (
            messages.map((msg) => (
              <tr key={msg.id} style={{ borderBottom: '1px solid #eee', backgroundColor: msg.isRead ? 'white' : '#f0f9ff' }}>
                <td style={{ padding: '1rem' }}>
                    <strong>{msg.name}</strong><br/>
                    <span style={{ fontSize: '0.85rem', color: '#666' }}>{msg.email}</span>
                </td>
                <td style={{ padding: '1rem' }}>{msg.subject}</td>
                <td style={{ padding: '1rem', fontSize: '0.9rem' }}>
                    {new Date(msg.createdAt).toLocaleDateString()}
                </td>
                <td style={{ padding: '1rem' }}>
                   {msg.isRead ? <span style={{color:'green'}}>Read</span> : <span style={{color:'orange', fontWeight:'bold'}}>New</span>}
                </td>
                <td style={{ padding: '1rem' }}>
                  {/* --- This button now opens the modal --- */}
                  <button 
                    onClick={() => handleView(msg)} 
                    style={{ marginRight: '0.5rem', padding: '0.5rem 1rem', background: '#3B82F6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    View
                  </button>
                  <button 
                    onClick={() => handleDelete(msg.id)} 
                    style={{ padding: '0.5rem 1rem', background: '#EF4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ padding: '2rem', textAlign: 'center' }}>No messages found.</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* --- THE MODAL COMPONENT --- */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={selectedMessage?.subject || 'Message Details'}
      >
        {selectedMessage && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: '0.5rem' }}>
                    <strong>From:</strong> 
                    <span>{selectedMessage.name} ({selectedMessage.email})</span>
                    
                    <strong>Phone:</strong> 
                    <span>{selectedMessage.phone || 'N/A'}</span>
                    
                    <strong>Date:</strong> 
                    <span>{new Date(selectedMessage.createdAt).toLocaleString()}</span>
                </div>
                
                <hr style={{ border: '0', borderTop: '1px solid #eee', width: '100%' }} />
                
                <div>
                    <strong>Message:</strong>
                    <p style={{ background: '#f9f9f9', padding: '1rem', borderRadius: '4px', marginTop: '0.5rem', whiteSpace: 'pre-wrap' }}>
                        {selectedMessage.message}
                    </p>
                </div>
            </div>
        )}
      </Modal>

    </div>
  );
};

export default AdminContacts;