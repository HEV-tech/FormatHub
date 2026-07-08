'use client';

export function FormatCard({ format, icon }: { format: string; icon?: string }) {
  return (
    <div className="border rounded-lg p-4 hover:shadow-lg transition">
      {icon && <div className="text-4xl mb-2">{icon}</div>}
      <h3 className="font-semibold">{format}</h3>
      <p className="text-sm text-gray-600">Conversion format</p>
    </div>
  );
}
