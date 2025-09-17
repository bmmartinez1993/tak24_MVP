"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const StarRating = ({ rating = 5 }) => {
  const [animationKey, setAnimationKey] = useState(0);

  const pulseDuration = 400;
  const delay = 200;
  const totalDuration = rating * pulseDuration;

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationKey((prevKey) => prevKey + 1);
    }, totalDuration + 1400); // Wait for the full sequence + a pause

    return () => clearInterval(interval);
  }, [rating, totalDuration]);

  return (
    <div key={animationKey} className="flex flex-row gap-1">
      {[...Array(rating)].map((_, index) => (
        <Image
          key={index}
          src="/images/star.svg"
          alt="Star"
          width={16}
          height={16}
          // Use the new pulse animation and remove opacity-0
          className="animate-pulse-star"
          style={{
            // The delay logic remains the same
            animationDelay: `${index * delay}ms`,
          }}
        />
      ))}
    </div>
  );
};

export default StarRating;
