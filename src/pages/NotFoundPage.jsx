import React from 'react'
import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <div>
      <h1>404-page not found</h1>
      <Link to="/">Go back Home</Link>
    </div>
  )
}

export default NotFoundPage