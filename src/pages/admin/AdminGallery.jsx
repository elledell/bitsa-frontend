import React, { useState, useEffect } from 'react';
import { getAllPublishedImages, uploadImageMetadata, deleteImage } from '../../api/galleryService';
import Spinner from '../../components/common/Spinner';
import Toast from '../../components/common/Toast';
import styles from './AdminForm.module.css';

const AdminGallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState(null);

  // Form State
  const [formState, setFormState] = useState({
    title: '',
    imageUrl: '', // <--- This line was broken, now fixed
    altText: '',
    category: 'Events',
    description: '',
    isPublished: true
  });

  useEffect(() => {
    fetchImages();
  } ,[]);

  const fetchImages = async () => {
    setLoading(true);
    try {
      const response = await getAllPublishedImages();
      setImages(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormState(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!formState.title || !formState.imageUrl) {
      setToast({ message: 'Title and Image URL are required.', type: 'error' });
      return;
    }

    setUploading(true);
    try {
      await uploadImageMetadata(formState);
      setToast({ message: 'Image saved successfully!', type: 'success' });
      // Reset form
      setFormState({ title: '', imageUrl: '', altText: '', category: 'Events', description: '', isPublished: true }); 
      fetchImages(); 
    } catch (err) {
      setToast({ message: 'Upload failed.', type: 'error' });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this image?')) {
      try {
        await deleteImage(id);
        setToast({ message: 'Image deleted.', type: 'success' });
        fetchImages();
      } catch (err) {
        setToast({ message: 'Delete failed.', type: 'error' });
      }
    }
  };

  if (loading) return <Spinner />;

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <h1>Manage Gallery</h1>

      <div className={styles.adminFormContainer} style={{ marginBottom: '3rem' }}>
        <h2>Add New Image</h2>
        <form onSubmit={handleUpload}>
          <div className={styles.formGroup}>
            <label>Title *</label>
            <input type="text" name="title" value={formState.title} onChange={handleFormChange} required />
          </div>

          <div className={styles.formGroup}>
            <label>Image URL * (Paste Imgur link here)</label>
            <input type="text" name="imageUrl" value={formState.imageUrl} onChange={handleFormChange} required placeholder="https://i.imgur.com/..." />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className={styles.formGroup}>
                <label>Category</label>
                <input type="text" name="category" value={formState.category} onChange={handleFormChange} />
            </div>
            <div className={styles.formGroup}>
                <label>Alt Text</label>
                <input type="text" name="altText" value={formState.altText} onChange={handleFormChange} />
            </div>
          </div>

          <div className={styles.formGroup}>
             <label className={styles.checkboxLabel}>
                <input type="checkbox" name="isPublished" checked={formState.isPublished} onChange={handleFormChange} />
                Publish Immediately
             </label>
          </div>

          <button type="submit" disabled={uploading} className={styles.submitButton}>
            {uploading ? 'Saving...' : 'Save Image'}
          </button>
        </form>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}>
        {images.map((img) => (
            <div key={img.id} style={{ border: '1px solid #eee', borderRadius: '8px', overflow: 'hidden', background: 'white' }}>
                <img src={img.imageUrl} alt={img.altText} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
                <div style={{ padding: '1rem' }}>
                    <h4 style={{ margin: '0 0 0.5rem 0' }}>{img.title}</h4>
                    <button 
                        onClick={() => handleDelete(img.id)} 
                        style={{ background: '#EF4444', color: 'white', border: 'none', padding: '0.25rem 0.75rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}
                    >
                        Delete
                    </button>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default AdminGallery;