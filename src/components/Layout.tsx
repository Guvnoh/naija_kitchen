import { Outlet, Link, useLocation } from 'react-router-dom'

export default function Layout() {
  const { pathname } = useLocation()

  return (
    <div className="app">
      <header className="header">
        <Link to="/" className="logo">Naija Kitchen</Link>
        <nav className="nav">
          <Link to="/" className={pathname === '/' ? 'active' : ''}>Home</Link>
          <Link to="/menu" className={pathname === '/menu' ? 'active' : ''}>Menu</Link>
          <Link to="/about" className={pathname === '/about' ? 'active' : ''}>About</Link>
          <Link to="/contact" className={pathname === '/contact' ? 'active' : ''}>Contact</Link>
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Naija Kitchen. All rights reserved.</p>
      </footer>
    </div>
  )
}
