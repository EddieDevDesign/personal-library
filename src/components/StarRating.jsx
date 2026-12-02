import { Star } from "lucide-react";

export default function StarRating({ rating }) {
  return (
    <span
      className="star-rating"
      role="img"
      aria-label={`Rating: ${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={17}
          className={index < rating ? "star-filled" : "star-empty"}
          aria-hidden="true"
        />
      ))}

      <span className="rating-value" aria-hidden="true">
        {rating}/5
      </span>
    </span>
  );
}
