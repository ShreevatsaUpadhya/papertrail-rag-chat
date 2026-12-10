import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Papertrail — Ask your documents', description: 'Private, source-backed answers from your own files.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
