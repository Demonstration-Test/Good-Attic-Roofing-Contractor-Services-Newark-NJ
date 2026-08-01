import { reviews } from "@/content/reviews";

import { ReviewStars } from "./review-stars";

export function ReviewLedger({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const visibleReviews = featuredOnly
    ? reviews.filter((review) => review.id === "mazed-shake" || review.id === "eileen-edwards")
    : reviews;

  return (
    <div className={featuredOnly ? "review-ledger review-ledger--featured" : "review-ledger"}>
      {visibleReviews.map((review) => (
        <figure key={review.id} className="review-entry">
          <figcaption>
            <span>{review.reviewer}</span>
            <ReviewStars />
          </figcaption>
          <blockquote>“{review.quote}”</blockquote>
        </figure>
      ))}
    </div>
  );
}
