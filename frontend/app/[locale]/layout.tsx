'use client';

import { use } from 'react';

export default function LayoutLocale({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  return (
    <div lang={locale}>
      {/* App Bar will be added here */}
      <main className="min-h-screen">
        {children}
      </main>
      {/* Footer will be added here */}
    </div>
  );
}
