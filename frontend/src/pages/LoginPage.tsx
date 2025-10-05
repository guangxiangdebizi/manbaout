import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useAuth } from '@/hooks/useAuth'

export const LoginPage = () => {
  const navigate = useNavigate()
  const { setToken, setUser } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleMockLogin = async () => {
    try {
      setLoading(true)
      setError(null)
      await new Promise((resolve) => setTimeout(resolve, 600))
      setToken('mock-token')
      setUser({
        id: 1,
        username: 'demo',
        displayName: '演示用户',
        language: 'zh-Hans',
        timezone: 'Asia/Shanghai',
        email: 'demo@example.com',
      })
      navigate('/')
    } catch (err) {
      console.error(err)
      setError('登录失败，请稍后再试')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>欢迎来到 Manba 社交平台</h1>
        <p>后续将集成 Google OAuth，这里先提供一个临时的登录入口。</p>
        <button type="button" className="app-button" onClick={handleMockLogin} disabled={loading}>
          {loading ? '登录中...' : '模拟登录'}
        </button>
        {error && <p className="login-error">{error}</p>}
      </div>
    </div>
  )
}
