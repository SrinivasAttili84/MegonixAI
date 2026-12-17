import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import { useScrollToTop, useScrollReveal } from '@/hooks/index.js';
import '@/styles/reveal.css';

/** Shell for every page: navbar, routed content, footer. */
export default function Layout() {
  useScrollToTop();
  useScrollReveal();

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
