'use client';

export function GlitchError({ message }: { message: string }) {
  return (
    <div className="glitch bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-100 p-4 rounded-lg border border-red-300 dark:border-red-700" data-text={message}>
      {message}
    </div>
  );
}
