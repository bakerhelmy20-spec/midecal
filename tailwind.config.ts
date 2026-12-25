import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { colors: { surface: '#F4F8FC', primary: '#0F5C9E', badge: '#2563EB', 'badge-soft': '#E6F0FA', ink: '#0F172A', muted: '#475569', border: '#DBEAFE' } } }, plugins: [] };
export default config;
