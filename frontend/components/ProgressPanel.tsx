'use client';

import { useState } from 'react';

export function ProgressPanel() {
  const [progress, setProgress] = useState(0);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Processing</h3>
        <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">Cancel</button>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-primary h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-2 text-sm text-gray-600">{progress}% Complete</p>
    </div>
  );
}
