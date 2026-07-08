'use client';

export default function LayoutLocale({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  return (
    <div lang={params.locale}>
      {/* App Bar will be added here */}
      <main className="min-h-screen">
        {children}
      </main>
      {/* Footer will be added here */}
    </div>
  );
}
