'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const themes: { [key: string]: string } = {
  '/': 'blue',
  '/about': 'green',
  '/services': 'purple',
  '/contact': 'orange',
};

export default function ThemeController() {
  const pathname = usePathname();

  useEffect(() => {
    const theme = themes[pathname] || 'blue';
    document.body.setAttribute('data-theme', theme);
  }, [pathname]);

  return null;
}
