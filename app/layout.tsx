import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Teco — Virtual Office',
  description: 'The AI-native agency floor. Watch the agents work, in real time.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
