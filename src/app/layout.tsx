import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/lib/auth';

export const metadata: Metadata = {
  title: 'Decalyze — Win your next DECA roleplay with real-world trends',
  description: 'Apply real-world business trends to your DECA roleplay and win. Browse KPIs, read curated articles, and practice with real scenarios.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
