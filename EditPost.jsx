import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getPost, updatePost } from '../services/api'
import PostForm from '../components/PostForm'

export default function EditPost() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [initial, setInitial] = React.useState(null)
  const [error, setError] = React.useState('')

  React.useEffect(() => {
    getPost(id).then(p => setInitial({ title: p.title, content: p.content, published: p.published}))
      .catch(e => setError(e.message || 'Error'))
  }, [id])

  const onSubmit = async (values) => {
    try {
      await updatePost(id, values)
      navigate(`/posts/${id}`)
    } catch (e) {
      alert(e.message || 'Failed to update')
    }
  }

  if (error) return <p style={{padding: 16, color: 'crimson'}}>{error}</p>
  if (!initial) return <p style={{padding: 16}}>Loading...</p>

  return <PostForm initialValues={initial} onSubmit={onSubmit} submitLabel="Update Post" />
}