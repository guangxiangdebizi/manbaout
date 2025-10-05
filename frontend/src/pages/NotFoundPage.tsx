import { Link } from 'react-router-dom'

export const NotFoundPage = () => {
  return (
    <section className="not-found">
      <h1>404</h1>
      <p>页面不存在，或者功能还在开发中。</p>
      <Link to="/" className="app-link">
        返回首页
      </Link>
    </section>
  )
}
