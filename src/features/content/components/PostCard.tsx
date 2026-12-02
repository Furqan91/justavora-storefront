import { Link } from 'react-router'
import { Icon } from '@/shared/components/Icon'
import type { Post } from '@/shared/content/site'

export function PostCard({ post }: { post: Post }) {
  return (
    <Link to={`/journal/${post.slug}`} className="post-card">
      <div className={`post-cover tone-${post.tone}`}><Icon name="sparkle" size={56} /></div>
      <div className="row muted small"><span className="badge badge-accent">{post.tag}</span><span>{post.date} · {post.minutes} min read</span></div>
      <h3>{post.title}</h3>
      <p className="muted">{post.excerpt}</p>
    </Link>
  )
}
