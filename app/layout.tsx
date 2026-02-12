import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'WriteFlow — AI-Powered Writing Assistant',
  description: 'Write better, faster, smarter with WriteFlow. The AI-powered writing assistant for teams and individuals.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
