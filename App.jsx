import React from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
import ListPosts from './ListPosts'
import ViewPost from './ViewPost'
import EditPost from './EditPost'
import NewPost from './NewPost'

const NavBar = () => (
  <nav style={{display: 'flex', gap: 12, padding: 16, borderBottom: '1px solid #eee'}}>
    <NavLink to="/" end>Home</NavLink>
    <NavLink to="/new">Add Post</NavLink>
  </nav>
)

export default function App() {
  return (
    <div style={{maxWidth: 900, margin: '0 auto', fontFamily: 'Inter, system-ui, Arial'}}>
      <NavBar />
      <Routes>
        <Route path="/" element={<ListPosts />} />
        <Route path="/posts/:id" element={<ViewPost />} />
        <Route path="/posts/:id/edit" element={<EditPost />} />
        <Route path="/new" element={<NewPost />} />
      </Routes>
    </div>
  )
}