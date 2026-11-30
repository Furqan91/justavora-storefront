import { useSearchParams } from 'react-router'
import { QueryState } from '@/shared/components/QueryState'
import { useCategories, useProducts } from '../api/catalogApi'
import { ProductCard } from '../components/ProductCard'

export function ProductListPage() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? undefined
  const page = Number(params.get('page') ?? 1)

  const products = useProducts({ page, pageSize: 20, category })
  const categories = useCategories()

  const selectCategory = (slug?: string) => setParams(slug ? { category: slug } : {})

  return (
    <section>
      <h1>Shop</h1>

      <nav className="chips">
        <button onClick={() => selectCategory()} aria-pressed={!category}>All</button>
        {categories.data?.map((c) => (
          <button key={c.id} onClick={() => selectCategory(c.slug)} aria-pressed={category === c.slug}>
            {c.name}
          </button>
        ))}
      </nav>

      <QueryState isLoading={products.isLoading} error={products.error}>
        {products.data?.items.length === 0 && <p className="muted">No products yet.</p>}
        <div className="grid">
          {products.data?.items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </QueryState>
    </section>
  )
}
