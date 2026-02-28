'use client';

import { useState, useEffect } from 'react';
import { Share2, Check, LinkIcon } from 'lucide-react';
import { usePathname } from '@/i18n/navigation'; // or 'next/navigation' if not using next-intl wrapper

export default function ShareButton() {
  const [copied, setCopied] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [currentUrl, setCurrentUrl] = useState('');
  const pathname = usePathname();

  // Build clean canonical URL (without query params)
  const baseUrl = process.env.NODE_ENV === 'development'
    ? 'http://localhost:3000'
    : 'https://quillabel.app';
  const cleanUrl = `${baseUrl}${pathname}`;

  // Robust product detail detection
  const isProductDetail = /^\/products\/[^/]+$/.test(pathname);

  useEffect(() => {
    // Set the current full URL only on client to avoid hydration mismatch
    setCurrentUrl(window.location.href);
  }, []);

  const handleShare = async (shareUrl: string) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: typeof document !== 'undefined' ? document.title : 'Quillabel – Hair Product Index',
          url: shareUrl,
        });
      } catch (err) {
        // User cancelled share – do nothing
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy:', err);
        alert('Could not copy link. Please try again.');
      }
    }
    setShowOptions(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setShowOptions(!showOptions)}
        className="p-2 rounded-lg bg-surface hover:bg-surface-hover border border-border transition-colors"
        aria-label="Share"
      >
        <Share2 className="w-5 h-5" />
      </button>

      {showOptions && (
        <div className="absolute right-0 mt-2 w-64 bg-surface rounded-xl border border-border shadow-lg p-2 z-50">
          <button
            onClick={() => handleShare(currentUrl || cleanUrl)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-hover transition-colors text-left"
          >
            <Share2 className="w-4 h-4 text-primary" />
            <div>
              <div className="font-medium text-foreground">Current view</div>
              <div className="text-xs text-muted">Share with all filters</div>
            </div>
          </button>

          <button
            onClick={() => handleShare(cleanUrl)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-hover transition-colors text-left"
          >
            <LinkIcon className="w-4 h-4 text-primary" />
            <div>
              <div className="font-medium text-foreground">Clean link</div>
              <div className="text-xs text-muted">
                {isProductDetail ? 'Product page only' : 'Unfiltered list'}
              </div>
            </div>
          </button>
        </div>
      )}

      {copied && (
        <div className="absolute right-0 mt-2 bg-primary text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 z-50">
          <Check className="w-4 h-4" />
          <span className="text-sm">Copied!</span>
        </div>
      )}
    </div>
  );
}