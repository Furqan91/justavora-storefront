import { PostCard } from '../components/PostCard'
import { posts } from '@/shared/content/site'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'

export function JournalPage() {
  useDocumentTitle('Journal')
  return (
    <div className="container">
      <div className="page-head">
        <p className="eyebrow">Journal</p>
        <h1>Ideas for a better home</h1>
        <p className="lead">Practical tips on cleaning, organising and making everyday life easier.</p>
      </div>
      <div className="post-grid" style={{ paddingBottom: 'var(--section-y)' }}>
        {posts.map((p) => <PostCard key={p.slug} post={p} />)}
      </div>
    </div>
  )
}
