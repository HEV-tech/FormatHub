'use client';

import { useRouter, usePathname } from 'next/navigation';

export function LocaleSwitcher() {
  const router = useRouter();
  const pathname = usePathname();

  const toggleLocale = (locale: string) => {
    const newPathname = pathname.replace(/^\/[a-z]{2}/, `/${locale}`);
    router.push(newPathname);
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={() => toggleLocale('en')}
        className="px-3 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition"
      >
        EN
      </button>
      <button
        onClick={() => toggleLocale('ru')}
        className="px-3 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition"
      >
        RU
      </button>
    </div>
  );
}
