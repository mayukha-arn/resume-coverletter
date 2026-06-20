import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Auto-Apply ATS Optimizer',
  description: 'Generate ATS-optimized resumes and cover letters powered by Claude AI',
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
