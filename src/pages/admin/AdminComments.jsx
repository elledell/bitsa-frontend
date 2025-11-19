import React, { useState, useEffect } from 'react';
import { getPendingComments, approveComment, deleteComment } from '../../api/adminCommentService';
import Spinner from '../../components/common/Spinner';
import Toast from '../../components/common/Toast';

const AdminComments = () => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchComments();
  }, []);

  const fetchComments = async () => {
    setLoading(true);
    try {
      const response = await getPendingComments();
      setComments(response.data);
    } catch (err) {
      console.error("Failed to fetch comments", err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await approveComment(id);
      setToast({ message: 'Comment approved!', type: 'success' });
      fetchComments(); // Refresh list to remove the approved comment
    } catch (err) {
      setToast({ message: 'Failed to approve.', type: 'error' });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this comment?')) {
      try {
        await deleteComment(id);
        setToast({ message: 'Comment deleted.', type: 'success' });
        fetchComments(); // Refresh list
      } catch (err) {
        setToast({ message: 'Failed to delete.', type: 'error' });
      }
    }
  };

  if (loading) return <Spinner />;

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <h1>Pending Comments</h1>
      <p>These comments are waiting for approval.</p>

      <table style={{ width: '100%', marginTop: '1rem', background: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <thead>
          <tr style={{ background: '#f9fafb', textAlign: 'left' }}>
            <th style={{ padding: '1rem' }}>Author</th>
            <th style={{ padding: '1rem' }}>Comment</th>
            <th style={{ padding: '1rem' }}>Date</th>
            <th style={{ padding: '1rem' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {comments.length > 0 ? (
            comments.map((comment) => (
              <tr key={comment.id} style={{ borderBottom: '1px solid #eee' }}>
                {/* UPDATE: We now use 'userName' directly because 
                   we are sending a flat DTO from the backend.
                */}
                <td style={{ padding: '1rem', fontWeight: 'bold', color: '#2563EB' }}>
                    {comment.userName || 'Unknown'}
                </td>
                <td style={{ padding: '1rem' }}>{comment.commentText}</td>
                <td style={{ padding: '1rem', fontSize: '0.9rem', color: '#666' }}>
                    {new Date(comment.createdAt).toLocaleString()}
                </td>
                <td style={{ padding: '1rem' }}>
                  <button 
                    onClick={() => handleApprove(comment.id)}
                    style={{ marginRight: '0.5rem', padding: '0.5rem 1rem', background: '#10B981', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    Approve
                  </button>
                  <button 
                    onClick={() => handleDelete(comment.id)}
                    style={{ padding: '0.5rem 1rem', background: '#EF4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
                No pending comments.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminComments;