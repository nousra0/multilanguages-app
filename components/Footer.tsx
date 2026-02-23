'use client';

import { useTranslations } from 'next-intl';
import { Container, Row, Col } from 'react-bootstrap';
import LanguageSwitcher from './LanguageSwitcher';

export default function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="site-footer mt-auto">
      <Container>
        <Row className="align-items-center justify-content-between">
          <Col xs="auto">
            <span className="text-white-50">
              {t('madeWith')} <strong>Next.js</strong> {t('and')} <strong>Bootstrap</strong>
            </span>
          </Col>
          <Col xs="auto">
            <span className="text-white-50 me-2">{t('languages')}:</span>
            <LanguageSwitcher />
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
