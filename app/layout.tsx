import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Multi-Language App | i18n Demo',
  description: 'A creative Next.js app with internationalization (i18n) and Bootstrap.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
