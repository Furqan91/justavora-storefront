import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { ShopTopBanner } from '@/features/banners'
import { Breadcrumbs } from '@/shared/components/Breadcrumbs'
import { Icon } from '@/shared/components/Icon'
import { Pagination } from '@/shared/components/Pagination'
import { QueryState } from '@/shared/components/QueryState'
import { ProductGridSkeleton } from '@/shared/components/Skeletons'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { useCategories, useProducts } from '../api/catalogApi'
import { ProductCard } from '../components/ProductCard'

const SORTS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name: A to Z' },
]
const PAGE_SIZE = 12

/** The product list. With `topSelling` it only shows products the store owner marked as top selling. */
export function ProductListPage({ topSelling = false }: { topSelling?: boolean }) {
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)

  const category = params.get('category') ?? undefined
  const search = params.get('search') ?? undefined
  const sort = params.get('sort') ?? 'newest'
  const min = params.get('min') ?? ''
  const max = params.get('max') ?? ''
  const page = Math.max(1, Number(params.get('page')) || 1)

  const categories = useCategories()
  const products = useProducts({
    page,
    pageSize: PAGE_SIZE,
    category,
    search,
    sort: sort === 'newest' ? undefined : sort,
    minPrice: min || undefined,
    maxPrice: max || undefined,
    topSelling,
  })

  const categoryName = categories.data?.find((c) => c.slug === category)?.name
  const baseTitle = topSelling ? "Avora's Top Selling" : 'All products'
  const basePath = topSelling ? '/top-selling' : '/shop'
  const heading = search ? `Results for “${search}”` : (categoryName ?? baseTitle)
  useDocumentTitle(search ? `Search: ${search}` : (categoryName ?? (topSelling ? baseTitle : 'Shop')))

  const update = (patch: Record<string, string | undefined>) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)))
    if (!('page' in patch)) next.delete('page')
    setParams(next)
  }

  const goToPage = (p: number) => {
    update({ page: p > 1 ? String(p) : undefined })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const hasFilters = Boolean(category || search || min || max)
  const total = products.data?.totalCount

  return (
    <div className="container">
      <ShopTopBanner />
      <div className="page-head">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: topSelling ? "Avora's Top Selling" : 'Products', to: basePath }, ...(categoryName ? [{ label: categoryName }] : [])]} />
        <h1>{heading}</h1>
      </div>

      <div className="shop-toolbar">
        <span className="count" aria-live="polite">{total === undefined ? ' ' : `${total} ${total === 1 ? 'product' : 'products'}`}</span>
        <button className="pill filter-toggle" aria-expanded={filtersOpen} onClick={() => setFiltersOpen((o) => !o)}>
          <Icon name="filter" size={16} /> Filters
        </button>
        <label className="visually-hidden" htmlFor="sort">Sort by</label>
        <select id="sort" className="select" value={sort} onChange={(e) => update({ sort: e.target.value === 'newest' ? undefined : e.target.value })}>
          {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>

      <div className="shop-layout">
        <aside className={filtersOpen ? 'filters open' : 'filters'} aria-label="Filters">
          <div>
            <h4>Category</h4>
            <div className="filter-list">
              <button aria-pressed={!category} onClick={() => update({ category: undefined })}>All products</button>
              {categories.data?.map((c) => (
                <button key={c.id} aria-pressed={category === c.slug} onClick={() => update({ category: c.slug })}>{c.name}</button>
              ))}
            </div>
          </div>
          <form
            key={`${min}-${max}`}
            onSubmit={(e) => {
              e.preventDefault()
              const data = new FormData(e.currentTarget)
              update({ min: String(data.get('min') ?? '') || undefined, max: String(data.get('max') ?? '') || undefined })
            }}
          >
            <h4>Price (Rs)</h4>
            <div className="price-range">
              <input className="input" name="min" type="number" min={0} inputMode="decimal" placeholder="Min" defaultValue={min} aria-label="Minimum price" />
              <span className="muted">–</span>
              <input className="input" name="max" type="number" min={0} inputMode="decimal" placeholder="Max" defaultValue={max} aria-label="Maximum price" />
            </div>
            <button className="btn btn-soft btn-sm btn-block" type="submit" style={{ marginTop: '0.75rem' }}>Apply</button>
          </form>
          {hasFilters && (
            <button className="btn btn-outline btn-sm" onClick={() => setParams({})}>Clear all</button>
          )}
        </aside>

        <section aria-label="Products">
          {hasFilters && (
            <div className="active-filters">
              {categoryName && <button className="pill" onClick={() => update({ category: undefined })}>{categoryName} <Icon name="close" size={14} /></button>}
              {search && <button className="pill" onClick={() => update({ search: undefined })}>“{search}” <Icon name="close" size={14} /></button>}
              {(min || max) && <button className="pill" onClick={() => update({ min: undefined, max: undefined })}>Rs {min || '0'} – {max ? `Rs ${max}` : 'any'} <Icon name="close" size={14} /></button>}
            </div>
          )}

          <QueryState isLoading={products.isLoading} error={products.error} loading={<ProductGridSkeleton count={PAGE_SIZE} className="grid-products cols-3" />}>
            {products.data && products.data.items.length === 0 ? (
              <div className="empty">
                <div className="art"><Icon name="search" size={30} /></div>
                <h2 className="h3">No products found</h2>
                <p className="muted">Try a different search or clear your filters.</p>
                <Link to={basePath} className="btn btn-primary" onClick={() => setParams({})}>View all products</Link>
              </div>
            ) : (
              <>
                <div className="grid-products cols-3">
                  {products.data?.items.map((p) => <ProductCard key={p.id} product={p} />)}
                </div>
                <Pagination page={page} totalPages={products.data?.totalPages ?? 1} onChange={goToPage} />
              </>
            )}
          </QueryState>
        </section>
      </div>
    </div>
  )
}
