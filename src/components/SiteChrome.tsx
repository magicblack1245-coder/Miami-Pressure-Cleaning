import { useEffect, useState } from 'react';
import { ArrowUp, ChevronDown, Instagram, Menu, Phone, X } from 'lucide-react';
import { FORM_URL, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_LINK, services } from '@/data';

type Route = 'home' | 'about' | 'services' | 'gallery' | 'contact' | 'privacy';

type HeaderProps = {
  route: Route;
  navigate: (path: string) => void;
};

export function Header({ route, navigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links: Array<{ label: string; path: string; route: Route }> = [
    { label: 'Home', path: '/', route: 'home' },
    { label: 'About Us', path: '/about', route: 'about' },
    { label: 'Services', path: '/services', route: 'services' },
    { label: 'Gallery', path: '/gallery', route: 'gallery' },
    { label: 'Contact', path: '/contact', route: 'contact' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (path: string) => {
    setMenuOpen(false);
    navigate(path);
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav-shell">
        <button className="brand" onClick={() => go('/')} aria-label="Miami Pressure Cleaning home">
          <img src="/mpc-logo.png" alt="Miami Pressure Cleaning logo" />
          <span><strong>Miami</strong><small>Pressure Cleaning</small></span>
        </button>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => <button key={link.path} className={route === link.route ? 'active' : ''} onClick={() => go(link.path)}>{link.label}</button>)}
        </nav>
        <div className="nav-actions">
          <a className="nav-phone" href={PHONE_LINK}><Phone size={16} /> <span>{PHONE_DISPLAY}</span></a>
          <button className="button button-orange button-small" onClick={() => go('/contact')}>Get a Free Quote <ChevronDown size={16} /></button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </div>
      {menuOpen && <div className="mobile-menu">
        <nav aria-label="Mobile navigation">
          {links.map((link) => <button key={link.path} className={route === link.route ? 'active' : ''} onClick={() => go(link.path)}>{link.label}</button>)}
        </nav>
        <a className="button button-orange" href={PHONE_LINK}><Phone size={17} /> Call {PHONE_DISPLAY}</a>
        <a className="mobile-inquiry" href={FORM_URL} target="_blank" rel="noreferrer">Open inquiry form</a>
      </div>}
    </header>
  );
}

export function Footer({ navigate }: { navigate: (path: string) => void }) {
  return <footer className="site-footer">
    <div className="container footer-grid">
      <div className="footer-brand">
        <img src="/mpc-logo.png" alt="Miami Pressure Cleaning" />
        <p>Professional residential and commercial pressure cleaning throughout South Florida. Helping properties look cleaner, fresher, and more welcoming.</p>
        <a className="instagram-link" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Instagram size={17} /> Follow on Instagram</a>
      </div>
      <div><h3>Explore</h3><div className="footer-links"><button onClick={() => navigate('/')}>Home</button><button onClick={() => navigate('/about')}>About Us</button><button onClick={() => navigate('/services')}>Services</button><button onClick={() => navigate('/gallery')}>Gallery</button><button onClick={() => navigate('/contact')}>Contact</button></div></div>
      <div><h3>Our services</h3><div className="footer-links">{services.map((service) => <button key={service.slug} onClick={() => navigate('/services')}>{service.title}</button>)}</div></div>
      <div><h3>Contact</h3><div className="footer-contact"><a href={PHONE_LINK}>{PHONE_DISPLAY}</a><span>South Florida, USA</span><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">@miami_pressure_cleaning</a><a href={FORM_URL} target="_blank" rel="noreferrer">Existing inquiry form</a></div></div>
    </div>
    <div className="container footer-bottom"><span>© 2026 Miami Pressure Cleaning. All Rights Reserved.</span><button onClick={() => navigate('/privacy')}>Privacy Policy</button><a href="https://vizentrasolutions.com/" target="_blank" rel="noopener noreferrer">Made By Vizentra Solutions</a></div>
  </footer>;
}

export function Loader() {
  const [visible, setVisible] = useState(true);
  useEffect(() => { const timer = window.setTimeout(() => setVisible(false), 850); return () => window.clearTimeout(timer); }, []);
  if (!visible) return null;
  return <div className="loader" aria-label="Loading Miami Pressure Cleaning"><div className="loader-mark"><img src="/mpc-logo.png" alt="" /><span /></div><p>Miami Pressure Cleaning</p></div>;
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const onScroll = () => setVisible(window.scrollY > 480); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll); }, []);
  if (!visible) return null;
  return <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp size={18} /></button>;
}
