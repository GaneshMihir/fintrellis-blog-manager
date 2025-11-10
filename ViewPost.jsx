import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { getPost } from '../services/api'

export default function ViewPost() {
  const { id } = useParams()
  const [post, setPost] = React.useState(null)
  const [error, setError] = React.useState('')

  React.useEffect(() => {
    getPost(id).then(setPost).catch(e => setError(e.message || 'Error'))
  }, [id])

  if (error) return <p style={{padding: 16, color: 'crimson'}}>{error}</p>
  if (!post) return <p style={{padding: 16}}>Loading...</p>

  return (
    <div style={{padding: 16}}>
      <h1>{post.title}</h1>
      <p style={{opacity: 0.7}}>{new Date(post.createdAt).toLocaleString()}</p>
      <p style={{whiteSpace: 'pre-wrap'}}>{post.content}</p>
      <div style={{marginTop: 16}}>
        <Link to={`/posts/${id}/edit`}>Edit</Link>
      </div>
    </div>
  )
}