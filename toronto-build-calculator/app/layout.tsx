import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Toronto Build Calculator',
  description:
    'Understand what you can build as-of-right on your Toronto lot under the Multiplex, Laneway Suite, and Garden Suite bylaws.',
  keywords: 'Toronto, multiplex, laneway suite, garden suite, zoning, bylaw calculator',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
