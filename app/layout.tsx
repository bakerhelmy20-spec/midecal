import type { Metadata } from 'next';
import './globals.css';
import { AppShell } from '@/components/layout/AppShell';
export const metadata: Metadata = { title: 'السجل الطبي العائلي', description: 'منصة عربية آمنة لتنظيم السجلات الطبية العائلية' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ar" dir="rtl"><body><AppShell>{children}</AppShell></body></html>; }
