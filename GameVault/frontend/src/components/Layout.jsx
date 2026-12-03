import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Gamepad2, Library, Heart, LayoutDashboard, LogOut, Search, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const signOut = () => { logout(); navigate('/'); };
  return <div className="app-shell">
    <header className="topbar">
      <Link to="/" className="brand"><span className="brand-mark"><Gamepad2 size={21}/></span>GAME<span>VAULT</span></Link>
      <nav className="main-nav">
        <NavLink to="/">Discover</NavLink>
        {user && <NavLink to="/library">My Library</NavLink>}
        {user && <NavLink to="/wishlist">Wishlist</NavLink>}
      </nav>
      <div className="top-actions">
        {user ? <><span className="user-chip">{user.name}</span>{user.role === 'admin' && <NavLink to="/admin" className="icon-link"><Shield size={17}/></NavLink>}<button className="icon-button" onClick={signOut} title="Log out"><LogOut size={18}/></button></> :
          <><Link className="text-link" to="/login">Log in</Link><Link className="button button-small" to="/register">Join GameVault</Link></>}
      </div>
    </header>
    <main className="page-wrap"><Outlet /></main>
    <footer className="footer"><span>GAMEVAULT</span><span>Build your collection. Find your next obsession.</span><span>© 2026</span></footer>
  </div>;
}
