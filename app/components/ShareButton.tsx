'use client';

import { useState, useEffect, useRef } from 'react';
import { Share2, Check, LinkIcon } from 'lucide-react';
import { usePathname } from '@/i18n/navigation';

export default function ShareButton() {
  const [copied, setCopied] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [currentUrl, setCurrentUrl] = useState('');
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Build clean canonical URL
  const baseUrl = process.env.NODE_ENV === 'development'
    ? 'http://localhost:3000'
    : 'https://quillabel.app';
  const cleanUrl = `${baseUrl}${pathname}`;
  const isProductDetail = /^\/products\/[^/]+$/.test(pathname);

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        showOptions &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setShowOptions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showOptions]);

  const handleShare = async (shareUrl: string) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: typeof document !== 'undefined' ? document.title : 'Quillabel – Hair Product Index',
          url: shareUrl,
        });
      } catch (err) {
        // User cancelled
      }
    } else {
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

  const toggleDropdown = () => setShowOptions(!showOptions);

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        onClick={toggleDropdown}
        className="p-2 rounded-lg bg-surface hover:bg-surface-hover border border-border transition-colors"
        aria-label="Share"
      >
        <Share2 className="w-5 h-5" />
      </button>

      {showOptions && (
        <div
          ref={dropdownRef}
          className="absolute right-0 mt-2 w-64 bg-surface rounded-xl border border-border shadow-lg p-2 z-50"
        >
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