import React, { useState, useEffect } from 'react';
import { getAllPublishedImages } from '../../api/galleryService';
import Spinner from '../../components/common/Spinner';
import styles from './GalleryPage.module.css';

const GalleryPage = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImages = async () => {
      setLoading(true);
      try {
        const response = await getAllPublishedImages();
        setImages(response.data);
      } catch (err) {
        console.error("Failed to fetch gallery images:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  if (loading) return <Spinner fullPage={true} />;

  return (
    <div className={styles.pageContainer}>
      <h1 className={styles.title}>Our Gallery</h1>
      <p className={styles.subtitle}>Highlights from our events and community activities.</p>
      
      <div className={styles.galleryGrid}>
        {images.length > 0 ? (
          images.map((image) => (
            <div key={image.id} className={styles.galleryItem}>
              <img 
                src={image.imageUrl} 
                alt={image.altText || image.title} 
                className={styles.image}
              />
              <div className={styles.imageInfo}>
                <h3>{image.title}</h3>
                <span className={styles.categoryTag}>{image.category}</span>
              </div>
            </div>
          ))
        ) : (
          <div className={styles.noImages}>
            <p>No images found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GalleryPage;