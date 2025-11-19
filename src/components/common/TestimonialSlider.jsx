import React, { useRef } from 'react';
import styles from './TestimonialSlider.module.css';

// Import your student images
import student1 from '../../assets/student1.webp';
import student2 from '../../assets/student2.webp';
import student3 from '../../assets/student3.webp';
import student4 from '../../assets/student4.jpg';

// Create the testimonials data
const testimonials = [
  {
    name: "Hellen Waithira",
    course: "Software Engineering",
    image: student1,
    text: "Chose BITSA because it offers more than just a degree. The hands-on learning, supportive lecturers, and strong community vibe really stood out. It's a place that pushes you to grow."
  },
  {
    name: "Dennis Dane",
    course: "Business in IT (BBIT)",
    image: student2,
    text: "I wanted more than just classroom theory. The practical approach to learning really clicked with me. The staff are super approachable, and I never feel like I'm going through it alone."
  },
  {
    name: "Alice Mwangi",
    course: "Networking",
    image: student4,
    text: "The networking labs are top-notch. We get to work with real hardware, which made all the difference when I was looking for an internship. I feel prepared for a real-world IT career."
  },
  {
    name: "David Kim",
    course: "Software Engineering",
    image: student3,
    text: "The hackathons and coding challenges are my favorite part. It's a competitive but friendly environment where everyone is learning from each other. I've built some amazing projects here."
  }
];

const TestimonialSlider = () => {
  // Create a ref for the scrolling container
  const sliderRef = useRef(null);

  // Create the scroll function
  const scroll = (direction) => {
    const slider = sliderRef.current;
    if (slider) {
      // Get the width of one card. 
      // We'll scroll by 50% of the visible width, which should be one card.
      const scrollAmount = slider.clientWidth * 0.5;
      
      if (direction === 'left') {
        slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  return (
    <section className={styles.testimonialSection}>
      <div className={styles.testimonialContainer}>
        <h2 className={styles.testimonialTitle}>What Student Says</h2>

        {/* Add a wrapper for arrows + slider */}
        <div className={styles.sliderWrapper}>
          
          {/* Add Left Arrow */}
          <button 
            className={`${styles.arrow} ${styles.arrowLeft}`} 
            onClick={() => scroll('left')}
            aria-label="Scroll left"
          >
            &larr; {/* Left arrow HTML entity */}
          </button>

          {/* Add the ref to the slider div */}
          <div className={styles.slider} ref={sliderRef}>
            <div className={styles.sliderTrack}>
              {testimonials.map((testimonial, index) => (
                <div className={styles.testimonialCard} key={index}>
                  <div className={styles.cardUser}>
                    <img src={testimonial.image} alt={testimonial.name} className={styles.userImage} />
                    <div className={styles.userInfo}>
                      <span className={styles.userName}>{testimonial.name}</span>
                      <span className={styles.userCourse}>{testimonial.course}</span>
                    </div>
                  </div>
                  <p className={styles.cardText}>
                    "{testimonial.text}"
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Add Right Arrow */}
          <button 
            className={`${styles.arrow} ${styles.arrowRight}`} 
            onClick={() => scroll('right')}
            aria-label="Scroll right"
          >
            &rarr; {/* Right arrow HTML entity */}
          </button>

        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;