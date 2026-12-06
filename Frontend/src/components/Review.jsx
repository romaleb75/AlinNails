import './Review.css';
import reviews from '../data/reviews';
import { useState, useEffect } from 'react';

function Review() {
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReview((prevReview) => {
        return (prevReview + 1) % reviews.length;
      });
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="review-container">
      <div className="review-heading">
        <span></span>
        <h3 className="review-title">Reviews</h3>
        <span></span>
      </div>
      <div className="review-card">
        <div className="review-header">
          <h4>{reviews[currentReview].name}</h4>
          <span>{'★'.repeat(reviews[currentReview].stars)}</span>
        </div>

        <p>"{reviews[currentReview].review}"</p>
      </div>
      <img
        src="/images/laska_hero_outro.jpg"
        alt="wave-effect"
        border="0"
      ></img>
    </div>
  );
}

export default Review;
