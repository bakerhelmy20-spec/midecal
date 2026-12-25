import type { Metadata } from 'next';
import { Cairo } from 'next/font/google';
import './globals.css';
import { AppShell } from '@/components/layout/AppShell';
const cairo = Cairo({ subsets: ['arabic'], display: 'swap' });
export const metadata: Metadata = { title: 'السجل الطبي العائلي', description: 'منصة عربية آمنة لتنظيم السجلات الطبية العائلية' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ar" dir="rtl"><body className={cairo.className}><AppShell>{children}</AppShell></body></html>; }
