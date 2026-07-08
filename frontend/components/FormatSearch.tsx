'use client';

export function FormatSearch() {
  return (
    <div className="flex gap-4">
      <input
        type="text"
        placeholder="Search formats..."
        className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
      />
      <select className="px-4 py-2 border rounded-lg focus:outline-none focus:border-primary">
        <option>All formats</option>
      </select>
    </div>
  );
}
