import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

import { useAuth } from '@/hooks/useAuth'

export const AppTopbar = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogout = useCallback(() => {
    logout()
    navigate('/login', { replace: true })
  }, [logout, navigate])

  return (
    <header className="app-topbar">
      <div className="app-topbar__title">即时通讯控制台</div>
      <div className="app-topbar__profile">
        {user && (
          <>
            <span className="app-topbar__name">{user.displayName || user.username}</span>
            <button type="button" className="app-button" onClick={handleLogout}>
              退出登录
            </button>
          </>
        )}
      </div>
    </header>
  )
}
