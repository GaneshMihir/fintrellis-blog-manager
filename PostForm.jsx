import React from 'react'

export default function PostForm({ initialValues = { title: '', content: '', published: true }, onSubmit, submitLabel = 'Save' }) {
  const [values, setValues] = React.useState(initialValues)
  const [errors, setErrors] = React.useState({})

  React.useEffect(() => setValues(initialValues), [initialValues])

  const validate = () => {
    const errs = {}
    if (!values.title || values.title.trim().length === 0) errs.title = 'Title is required'
    if ((values.title || '').length > 200) errs.title = 'Title must be ≤ 200 chars'
    if (!values.content || values.content.trim().length === 0) errs.content = 'Content is required'
    return errs
  }

  const submit = (e) => {
    e.preventDefault()
    const v = validate()
    setErrors(v)
    if (Object.keys(v).length === 0) onSubmit(values)
  }

  return (
    <form onSubmit={submit} style={{display: 'grid', gap: 12, padding: 16}}>
      <label>
        Title
        <input
          type="text"
          value={values.title}
          onChange={e => setValues(v => ({...v, title: e.target.value}))}
          placeholder="Post title"
          style={{display: 'block', width: '100%', padding: 8, marginTop: 4}}
        />
      </label>
      {errors.title && <p style={{color: 'crimson', marginTop: -8}}>{errors.title}</p>}

      <label>
        Content
        <textarea
          value={values.content}
          onChange={e => setValues(v => ({...v, content: e.target.value}))}
          placeholder="Write your content..."
          rows={10}
          style={{display: 'block', width: '100%', padding: 8, marginTop: 4}}
        />
      </label>
      {errors.content && <p style={{color: 'crimson', marginTop: -8}}>{errors.content}</p>}

      <label style={{display: 'flex', gap: 8, alignItems: 'center'}}>
        <input
          type="checkbox"
          checked={values.published}
          onChange={e => setValues(v => ({...v, published: e.target.checked}))}
        />
        Published
      </label>

      <button type="submit">{submitLabel}</button>
    </form>
  )
}