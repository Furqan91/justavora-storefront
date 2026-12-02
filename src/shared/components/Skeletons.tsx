export function ProductGridSkeleton({ count = 8, className = 'grid-products' }: { count?: number; className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} style={{ display: 'grid', gap: 12 }}>
          <div className="skeleton" style={{ aspectRatio: '1 / 1' }} />
          <div className="skeleton" style={{ height: 14, width: '40%', borderRadius: 8 }} />
          <div className="skeleton" style={{ height: 18, width: '75%', borderRadius: 8 }} />
        </div>
      ))}
    </div>
  )
}
