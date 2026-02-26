'use client';

import { usePathname } from '@/i18n/navigation';
import HeaderBar from './HeaderBar';

export default function HeaderWrapper() {
  const pathname = usePathname();
  // Hide header on homepage (pathname === '/')
  if (pathname === '/') return null;
  return <HeaderBar logoSize="sm" />;
}