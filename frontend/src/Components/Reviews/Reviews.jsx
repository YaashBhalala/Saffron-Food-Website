/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from "react";
import "./Reviews.css";

const reviewsData = [
  {
    id: 1,
    name: "John Doe",
    text: "This product is amazing! It has completely transformed my workflow. I highly recommend it to anyone looking for a solution like this.",
  },
  {
    id: 2,
    name: "Jane Smith",
    text: "I was hesitant to try this at first, but I'm so glad I did. It's incredibly easy to use and has saved me so much time and effort.",
  },
  {
    id: 3,
    name: "Peter Jones",
    text: "The customer support is outstanding. They were quick to answer my questions and helped me resolve an issue I was having. Great experience overall!",
  },
  // Add more reviews as needed
];

const Reviews = () => {
  const [currentReview, setCurrentReview] = useState(0);
  const reviewRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    let timeoutId; // To store the timeout ID
    let intervalId; // To store the interval ID for the automatic review change

    const slideReview = () => {
      if (reviewRef.current) {
        reviewRef.current.style.transition = "transform 1s ease-in-out, opacity 1s ease"; // Increased transition duration to 1s
        reviewRef.current.style.transform = "translateX(100%)";
        reviewRef.current.style.opacity = 0;

        timeoutId = setTimeout(() => {
          if (reviewRef.current) {
            reviewRef.current.style.transition = "none";
            reviewRef.current.style.transform = "translateX(-100%)";
            reviewRef.current.style.opacity = 0;
            setCurrentReview((prevReview) => (prevReview + 1) % reviewsData.length); // Use modulo to cycle through reviews

            setTimeout(() => {
              if (reviewRef.current) {
                reviewRef.current.style.transition = "transform 1s ease-in-out, opacity 1s ease"; // Reset the transition
                reviewRef.current.style.transform = "translateX(0)";
                reviewRef.current.style.opacity = 1;
              }
            }, 50);
          }
        }, 1000); // Increased timeout to 1000ms (1 second)
      }
    };

    if (!isHovered) {
      slideReview();
      intervalId = setInterval(slideReview, 10000); // Change review every 10 seconds (slower)
    }

    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, [isHovered]);

  return (
    <section
      className="reviews"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="reviews__container">
        <div className="reviews__content" ref={reviewRef}>
          <h2 className="reviews__title">What Our Customers Say</h2>
          {reviewsData[currentReview] && (
            <>
              <p className="reviews__text">{reviewsData[currentReview].text}</p>
              <p className="reviews__author">- {reviewsData[currentReview].name}</p>
            </>
          )}
        </div>
        <div className="reviews__dots">
          {reviewsData.map((_, index) => (
            <span
              key={index}
              className={`reviews__dot ${index === currentReview ? "active" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
