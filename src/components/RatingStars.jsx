export default function RatingStars({ rating }) {
  const stars = Array.from({ length: 5 }, (_, i) => i + 1)
  return (
    <div className="flex items-center gap-1 text-amber-500">
      {stars.map((star) => (
        <span key={star}>{rating >= star ? '★' : '☆'}</span>
      ))}
      <span className="ml-1 text-xs text-muted">{rating.toFixed(1)}</span>
    </div>
  )
}

