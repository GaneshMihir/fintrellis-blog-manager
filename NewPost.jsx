import React from 'react'
import { useNavigate } from 'react-router-dom'
import { createPost } from '../services/api'
import PostForm from '../components/PostForm'

export default function NewPost() {
  const navigate = useNavigate()

  const onSubmit = async (values) => {
    try {
      const created = await createPost(values)
      navigate(`/posts/${created.id}`)
    } catch (e) {
      alert(e.message || 'Failed to create')
    }
  }

  return <PostForm onSubmit={onSubmit} submitLabel="Create Post" />
}