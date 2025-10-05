import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: '会话', end: true },
  { to: '/contacts', label: '联系人' },
  { to: '/feed', label: '动态' },
  { to: '/notifications', label: '通知' },
]

export const AppSidebar = () => {
  return (
    <aside className="app-sidebar">
      <div className="app-sidebar__logo">Manba IM</div>
      <nav className="app-sidebar__nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              isActive ? 'app-link app-link--active' : 'app-link'
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
