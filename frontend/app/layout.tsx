import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FormatHub - Universal File Converter',
  description: 'Convert, compress, and edit files in 100+ formats',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-light dark:bg-dark text-dark dark:text-light">
        {children}
      </body>
    </html>
  );
}
