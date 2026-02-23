import { getTranslations } from 'next-intl/server';
import { Container, Row, Col } from 'react-bootstrap';
import Link from 'next/link';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default async function HomePage() {
  const t = await getTranslations('hero');
  const tFeatures = await getTranslations('features');
  const tAbout = await getTranslations('about');

  return (
    <>
      {/* Hero */}
      <section className="hero-gradient text-white py-5 pt-5 pb-5 pb-lg-6">
        <div className="position-relative z-1">
          <Container className="pt-5 pt-lg-6 pb-5">
            <Row className="align-items-center min-vh-50 py-5">
              <Col lg={7} className="text-center text-lg-start">
                <h1 className="display-4 fw-bold mb-3" style={{ letterSpacing: '-0.02em' }}>
                  {t('title')}
                </h1>
                <p className="lead mb-4 opacity-90" style={{ fontSize: '1.2rem', maxWidth: '28rem' }}>
                  {t('subtitle')}
                </p>
                <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start">
                  <Link href="#features" className="btn btn-primary-custom btn-lg">
                    {t('cta')}
                  </Link>
                  <Link href="#about" className="btn btn-outline-light-custom btn-lg">
                    {t('learnMore')}
                  </Link>
                </div>
              </Col>
              <Col lg={5} className="d-flex align-items-center justify-content-center justify-content-lg-end mt-4 mt-lg-0">
                <div className="hero-lang-switcher">
                  <LanguageSwitcher />
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-5 py-lg-6">
        <Container>
          <Row className="justify-content-center mb-5">
            <Col md={8} className="text-center">
              <h2 className="display-6 fw-bold mb-2" style={{ color: 'var(--color-primary)' }}>
                {tFeatures('title')}
              </h2>
              <p className="text-muted fs-5">{tFeatures('subtitle')}</p>
            </Col>
          </Row>
          <Row xs={1} md={3} className="g-4">
            <Col>
              <div className="feature-card">
                <div className="feature-icon">⚡</div>
                <h3 className="h5 fw-bold mb-2">{tFeatures('one.title')}</h3>
                <p className="text-muted mb-0 small">{tFeatures('one.desc')}</p>
              </div>
            </Col>
            <Col>
              <div className="feature-card">
                <div className="feature-icon">↔️</div>
                <h3 className="h5 fw-bold mb-2">{tFeatures('two.title')}</h3>
                <p className="text-muted mb-0 small">{tFeatures('two.desc')}</p>
              </div>
            </Col>
            <Col>
              <div className="feature-card">
                <div className="feature-icon">🔍</div>
                <h3 className="h5 fw-bold mb-2">{tFeatures('three.title')}</h3>
                <p className="text-muted mb-0 small">{tFeatures('three.desc')}</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* About */}
      <section id="about" className="py-5">
        <Container>
          <Row className="justify-content-center">
            <Col lg={8}>
              <div className="about-section text-center">
                <h2 className="h3 fw-bold mb-3" style={{ color: 'var(--color-primary)' }}>
                  {tAbout('title')}
                </h2>
                <p className="text-muted mb-0" style={{ fontSize: '1.05rem' }}>
                  {tAbout('body')}
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Contact anchor */}
      <section id="contact" className="py-4" aria-hidden="true" />
    </>
  );
}
