'use client';

import { useState, useEffect } from 'react';

export default function PromoBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const closed = localStorage.getItem('promoBannerClosed') === 'true';
    setIsVisible(!closed);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem('promoBannerClosed', 'true');
  };

  if (!isVisible) return null;

  return (
    <div className="bg-peach text-brown-dark text-base py-3 px-4 relative text-center font-medium text-red-500"> {/* text-sm → text-base, py-2 → py-3 */}
      <div className="max-w-7xl mx-auto pr-8">
        <p className="leading-relaxed"> {/* 适当增加行距 */}
          New Customer 10% Off on Your First Visit!{' '}
        </p>
      </div>
      <button
        onClick={handleClose}
        className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-xl hover:bg-brown-dark/10 rounded-full transition-colors" /* 按钮稍大 */
        aria-label="Close"
      >
        ✕
      </button>
    </div>
  );
}