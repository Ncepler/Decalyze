import type { Metadata } from 'next';
import './globals.css';
import { ConvexClientProvider } from './ConvexClientProvider';
import { AuthProvider } from '@/lib/auth';
import { SeedOnMount } from '@/components/SeedOnMount';

// This app is fully dynamic (auth-gated, Convex-backed) — no static prerendering.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Decalyze — Win your next DECA roleplay with real-world trends',
  description: 'Apply real-world business trends to your DECA roleplay and win. Browse KPIs, read curated articles, and practice with real scenarios.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ConvexClientProvider>
          <AuthProvider>
            <SeedOnMount />
            {children}
          </AuthProvider>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
