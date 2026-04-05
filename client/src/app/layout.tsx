import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import QueryProvider from '@/providers/QueryProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'TaskHub | Next-Gen Productivity',
  description: 'A modern, high-performance task management system with 3D dynamics.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <QueryProvider>
          <div className="mesh-bg" />
          <main className="relative min-h-screen selection:bg-indigo-500/30 overflow-hidden" suppressHydrationWarning>
            {children}
          </main>
        </QueryProvider>
      </body>
    </html>
  );
}
