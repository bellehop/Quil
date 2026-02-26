'use client';

import { usePathname, useRouter } from '@/i18n/navigation';
import { useSearchParams } from 'next/navigation';
import { LayoutGrid, List } from 'lucide-react';

interface ViewToggleProps {
  currentView: 'grid' | 'list';
}

export default function ViewToggle({ currentView }: ViewToggleProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const setView = (view: 'grid' | 'list') => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('view', view);
    params.set('page', '1');
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="flex items-center gap-1 bg-surface-hover rounded-lg p-1 border border-border">
      <button
        onClick={() => setView('grid')}
        className={`p-2 rounded-md transition-colors ${
          currentView === 'grid'
            ? 'bg-primary text-white'
            : 'text-foreground/70 hover:text-foreground hover:bg-surface-active'
        }`}
        aria-label="Grid view"
        title="Grid view"
      >
        <LayoutGrid className="w-5 h-5" />
      </button>
      <button
        onClick={() => setView('list')}
        className={`p-2 rounded-md transition-colors ${
          currentView === 'list'
            ? 'bg-primary text-white'
            : 'text-foreground/70 hover:text-foreground hover:bg-surface-active'
        }`}
        aria-label="List view"
        title="List view"
      >
        <List className="w-5 h-5" />
      </button>
    </div>
  );
}