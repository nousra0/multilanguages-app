'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { useLocale } from 'next-intl';

export default function Header() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const locale = useLocale();
  const isHome = pathname === `/${locale}` || pathname === '/';

  return (
    <Navbar
      expand="lg"
      className={`navbar-hero ${isHome ? 'position-absolute top-0 start-0 end-0 z-3' : ''} py-3`}
      style={isHome ? { background: 'transparent' } : { background: 'var(--color-primary)' }}
    >
      <Container>
        <Link href="/" className="navbar-brand">
          i18n App
        </Link>
        <Navbar.Toggle aria-controls="main-nav" className="border-0" style={{ color: '#fff' }} />
        <Navbar.Collapse id="main-nav">
          <Nav className="mb-2 mb-lg-0">
            <Link href="/" className="nav-link">{t('home')}</Link>
            <Nav.Link href="#features">{t('features')}</Nav.Link>
            <Nav.Link href="#about">{t('about')}</Nav.Link>
            <Nav.Link href="#contact">{t('contact')}</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
