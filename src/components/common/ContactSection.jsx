import React, { useState } from 'react';
import { submitContactMessage } from '../../api/contactService';
import styles from './ContactSection.module.css';

// 1. Import your icons
import locationIcon from '../../assets/location.png';
import phoneIcon from '../../assets/phone.png';
import emailIcon from '../../assets/email.png';

const ContactSection = () => {
  // 2. All your form logic is now here
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(false);

    try {
      // Data format matches your ContactRequest DTO
      const response = await submitContactMessage(formState);
      if (response.data.success) {
        setSuccess(true);
        setFormState({ name: '', email: '', phone: '', subject: '', message: '' }); // Reset form
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send message.');
    } finally {
      setSubmitting(false);
    }
  };

  // 3. The JSX contains both columns
  return (
    <section className={styles.contactSection}>
      <div className={styles.container}>
        {/* --- Column 1: Contact Form --- */}
        <div className={styles.formWrapper}>
          <h2>Send us a message</h2>
          
          {success ? (
            <div className={styles.successBox}>
              Message sent! We'll get back to you soon.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              {/* This is the form from your ContactPage.jsx */}
              <div className={styles.formGroup}>
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="phone">Phone (Optional)</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formState.phone}
                  onChange={handleChange}
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formState.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className={styles.submitButton} disabled={submitting}>
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
              {error && <p className={styles.error}>{error}</p>}
            </form>
          )}
        </div>

        {/* --- Column 2: "Get in touch" Details --- */}
        <div className={styles.detailsWrapper}>
          <h2>Get in touch</h2>
          <p>
            Our team is here to help. Get in touch today to discuss how we can bring your ideas to life.
          </p>

          <ul className={styles.detailsList}>
            <li>
              <img src={locationIcon} alt="Location" className={styles.icon} />
              <span>UEAB, Kapsabet, Kenya</span>
            </li>
            <li>
              <img src={phoneIcon} alt="Phone" className={styles.icon} />
              <span>+254794847876</span>
            </li>
            <li>
              <img src={emailIcon} alt="Email" className={styles.icon} />
              <span>info@bitsa.com</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;