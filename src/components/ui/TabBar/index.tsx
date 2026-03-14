'use client';

import Link from 'next/link';
import type { TabBarProps } from './types';

export function TabBar({ tabs, activeRoute, className = '' }: TabBarProps) {
  return (
    <nav
      className={`fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-bg-secondary pb-[env(safe-area-inset-bottom)] ${className}`}
    >
      <div className="mx-auto flex h-[var(--tab-bar-height)] max-w-[var(--max-width-app)] items-center justify-around">
        {tabs.map((tab) => {
          const isActive = activeRoute === tab.route;

          return (
            <Link
              key={tab.route}
              href={tab.route}
              className={`flex min-w-0 flex-1 flex-col items-center gap-0.5 py-[var(--spacing-xs)] text-center transition-colors duration-[var(--transition-fast)] ${
                isActive ? '' : 'text-text-tertiary'
              }`}
              style={isActive && tab.pillarColor ? { color: tab.pillarColor } : undefined}
            >
              <span className="text-[length:var(--text-xl)]">{tab.icon}</span>
              <span className="text-[length:var(--text-xs)] font-medium">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
