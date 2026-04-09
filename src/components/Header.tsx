import { NavLink } from 'react-router-dom'

export const Header = () => {
  return (
    <header
      style={{
        padding: '1rem',
        background: '#19a580',
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}
    >
      <h1> NAOMY BLOG MANAGER </h1>

      <nav style={{ display: 'flex', gap: '1rem' }}>
        <NavLink to="/" style={{ color: 'white' }}>
          Accueil
        </NavLink>
        <NavLink to="/articles" style={{ color: 'white' }}>
          Articles
        </NavLink>
        <NavLink to="/new" style={{ color: 'white' }}>
          Nouvel article
        </NavLink>
      </nav>
    </header>
  )
}
