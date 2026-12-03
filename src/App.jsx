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
function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="container footer-content">
        <div>
          <Link to="/" className="logo footer-logo">
            WEB<span>WORK</span>
          </Link>
          <p>Знаходьте перевірених майстрів для будь-яких завдань.</p>
        </div>

        <div>
          <h3>Навігація</h3>
          <Link to="/">Головна</Link>
          <Link to="/catalog">Каталог майстрів</Link>
          <Link to="/login">Вхід</Link>
        </div>

        <div>
          <h3>Контакти</h3>
          <p>Україна, Житомир</p>
          <p>webwork@example.com</p>
        </div>
      </div>

      <div className="copyright">
        © 2026 WEB WORK. Усі права захищені.
      </div>
    </footer>
  );
}
function MasterCard({ master }) {
  return (
    <div className="master-card">
      <Link to={`/masters/${master.id}`}>
        <img src={master.image} alt={master.profession} className="master-image" />
      </Link>

      <div className="master-info">
        <div className="master-top">
          <span className="profession">{master.profession}</span>
          <span className="rating">
            <Star size={15} fill="currentColor" />
            {master.rating}
          </span>
        </div>

        <h3>
          <Link to={`/masters/${master.id}`}>{master.name}</Link>
        </h3>

        <p className="location">
          <MapPin size={15} /> {master.city}
        </p>

        <p className="experience">
          Досвід: {master.experience} років · {master.reviews} відгуків
        </p>

        <div className="card-bottom">
          <strong>від {master.price} грн</strong>
          <Link to={`/masters/${master.id}`} className="details-link">
            Детальніше <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
