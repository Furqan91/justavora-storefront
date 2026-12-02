import { Link, useParams } from 'react-router'
import { Breadcrumbs } from '@/shared/components/Breadcrumbs'
import { Icon } from '@/shared/components/Icon'
import { posts } from '@/shared/content/site'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { PostCard } from '../components/PostCard'
import { NotFoundPage } from './NotFoundPage'

export function JournalPostPage() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)
  useDocumentTitle(post?.title)
  if (!post) return <NotFoundPage />

  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3)

  return (
    <div className="container">
      <article className="article">
        <div className="page-head" style={{ paddingBottom: 0 }}>
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Journal', to: '/journal' }, { label: post.tag }]} />
          <h1>{post.title}</h1>
          <p className="muted">{post.date} · {post.minutes} min read</p>
        </div>
        <div className={`article-cover tone-${post.tone}`}><Icon name="sparkle" size={72} /></div>
        <div className="prose">
          <p className="lead" style={{ maxWidth: 'none' }}>{post.excerpt}</p>
          {post.body.map((para, i) => <p key={i}>{para}</p>)}
        </div>
        <Link to="/journal" className="arrow-link" style={{ marginTop: '2rem' }}><Icon name="chevronLeft" size={18} /> All articles</Link>
      </article>

      <section className="section-tight">
        <div className="section-head"><h2 className="h2">Keep reading</h2></div>
        <div className="post-grid">{more.map((p) => <PostCard key={p.slug} post={p} />)}</div>
      </section>
    </div>
  )
}
