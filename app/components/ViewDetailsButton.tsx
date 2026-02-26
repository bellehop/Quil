'use client';

import { Link } from '@/i18n/navigation';
import { ReactNode } from 'react';

interface ViewDetailsButtonProps {
  href: string;
  children?: ReactNode;
  className?: string;
}

export default function ViewDetailsButton({ href, children, className = '' }: ViewDetailsButtonProps) {
  return (
    <Link
      href={href}
      className={`bg-transparent border border-primary text-primary hover:bg-primary/10 font-medium py-2 px-3 rounded text-sm text-center transition-colors ${className}`}
    >
      {children || 'View Details'}
    </Link>
  );
}