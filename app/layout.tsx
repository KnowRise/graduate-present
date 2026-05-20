import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Graduation Present OS',
  description: 'A retro one-page graduation web app'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}