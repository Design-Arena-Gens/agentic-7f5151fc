import './globals.css';
import type { ReactNode } from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'MenuLens — AI Menu Translation & Explanations',
  description:
    'Snap a photo of any menu to get instant translations, rich descriptions, and allergy insights. Mobile-first, fast, and beautiful.',
  metadataBase: new URL('https://agentic-7f5151fc.vercel.app'),
  openGraph: {
    title: 'MenuLens — AI Menu Translation & Explanations',
    description:
      'Snap a photo of any menu to get instant translations, rich descriptions, and allergy insights.',
    url: 'https://agentic-7f5151fc.vercel.app',
    siteName: 'MenuLens',
    images: [
      {
        url:
          'https://images.unsplash.com/photo-1526312426976-593c2b999c1a?q=80&w=1600&auto=format&fit=crop',
        width: 1600,
        height: 900,
        alt: 'Dining table with menu and food',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <header className="sticky top-0 z-40 w-full border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
          <div className="container-responsive flex h-14 items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-blue-600 text-white font-bold">M</span>
              <span className="font-semibold">MenuLens</span>
            </Link>
            <nav className="flex items-center gap-3 text-sm">
              <Link href="/demo" className="btn-primary h-9 px-3 py-2">Try a Demo</Link>
            </nav>
          </div>
        </header>
        <main className="pb-16">{children}</main>
        <footer className="border-t py-8 text-center text-sm text-slate-500">
          <div className="container-responsive">
            © {new Date().getFullYear()} MenuLens. Made for travelers and food lovers.
          </div>
        </footer>
      </body>
    </html>
  );
}
