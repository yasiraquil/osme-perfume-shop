export default function StarRating({ rating = 0, size = 16, interactive = false, onChange }) {
  const stars = [1, 2, 3, 4, 5]
  return (
    <span
      className="star-rating"
      role={interactive ? 'radiogroup' : 'img'}
      aria-label={`${rating} out of 5 stars`}
      style={{ display: 'inline-flex', gap: 2 }}
    >
      {stars.map(n => (
        <span
          key={n}
          role={interactive ? 'radio' : undefined}
          aria-checked={interactive ? n === rating : undefined}
          tabIndex={interactive ? 0 : undefined}
          onClick={interactive ? () => onChange?.(n) : undefined}
          onKeyDown={interactive ? e => {
            if (e.key === 'ArrowRight' && n < 5) onChange?.(n + 1)
            if (e.key === 'ArrowLeft'  && n > 1) onChange?.(n - 1)
            if (e.key === 'Enter' || e.key === ' ') onChange?.(n)
          } : undefined}
          style={{
            fontSize: size,
            color: n <= rating ? 'var(--gold)' : 'var(--line)',
            cursor: interactive ? 'pointer' : 'default',
            lineHeight: 1,
          }}
        >
          ★
        </span>
      ))}
    </span>
  )
}
