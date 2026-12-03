import { useState } from 'react';
import {
  Routes,
  Route,
  Link,
  useParams,
  useNavigate
} from 'react-router-dom';

import {
  Search,
  User,
  Star,
  MapPin,
  Briefcase,
  ArrowRight,
  CheckCircle,
  Menu,
  X
} from 'lucide-react';

import { masters, categories } from './data';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container nav">
        <Link to="/" className="logo">
          WEB<span>WORK</span>
        </Link>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Головна</Link>
          <Link to="/catalog" onClick={() => setMenuOpen(false)}>Каталог</Link>
          <Link to="/#about" onClick={() => setMenuOpen(false)}>Про нас</Link>
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="login-link">Увійти</Link>
          <Link to="/register" className="btn btn-primary">Реєстрація</Link>
        </div>
      </div>
    </header>
  );
}