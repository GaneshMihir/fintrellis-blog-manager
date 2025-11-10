import React from 'react'
import { Link } from 'react-router-dom'
import { getPosts, deletePost } from '../services/api'

export default function ListPosts() {
  const [posts, setPosts] = React.useState([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState('')

  const load = async () => {
    try {
      setLoading(true)
      const data = await getPosts()
      setPosts(data)
    } catch (e) {
      setError(e.message || 'Error')
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => { load() }, [])

  const onDelete = async (id) => {
    if (!confirm('Delete this post?')) return
    try {
      await deletePost(id)
      setPosts(p => p.filter(x => x.id !== id))
    } catch (e) {
      alert(e.message || 'Failed to delete')
    }
  }

  if (loading) return <p style={{padding: 16}}>Loading...</p>
  if (error) return <p style={{padding: 16, color: 'crimson'}}>{error}</p>

  return (
    <div style={{padding: 16}}>
      <h1>Blog Posts</h1>
      {posts.length === 0 && <p>No posts yet. Click "Add Post".</p>}
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16}}>
        {posts.map(p => (
          <article key={p.id} style={{border: '1px solid #eee', borderRadius: 12, padding: 16}}>
            <h3 style={{margin: '4px 0 8px'}}>{p.title}</h3>
            <p style={{opacity: 0.8, fontSize: 14}}>{new Date(p.createdAt).toLocaleString()}</p>
            <p style={{minHeight: 40}}>{(p.content || '').slice(0, 120)}{(p.content || '').length > 120 ? '…' : ''}</p>
            <div style={{display: 'flex', gap: 8}}>
              <Link to={`/posts/${p.id}`}>View</Link>
              <Link to={`/posts/${p.id}/edit`}>Edit</Link>
              <button onClick={() => onDelete(p.id)}>Delete</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}