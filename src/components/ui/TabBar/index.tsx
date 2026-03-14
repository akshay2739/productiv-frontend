'use client';

import Link from 'next/link';
import type { TabBarProps } from './types';

export function TabBar({ tabs, activeRoute, className = '' }: TabBarProps) {
  return (
    <nav
      className={`fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-bg-secondary/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md ${className}`}
    >
      <div className="mx-auto flex h-[var(--tab-bar-height)] max-w-[var(--max-width-app)] items-center justify-around">
        {tabs.map((tab) => {
          const isActive = activeRoute === tab.route;

          return (
            <Link
              key={tab.route}
              href={tab.route}
              className={`flex min-w-0 flex-1 flex-col items-center gap-1 py-[var(--spacing-xs)] text-center transition-colors duration-[var(--transition-fast)] ${
                isActive ? 'font-semibold' : 'text-text-tertiary'
              }`}
              style={isActive && tab.pillarColor ? { color: tab.pillarColor } : undefined}
            >
              <span className="text-[length:var(--text-2xl)]">{tab.icon}</span>
              <span className="text-[length:var(--text-xs)] font-medium">{tab.label}</span>
              {isActive && (
                <span
                  className="h-0.5 w-4 rounded-full"
                  style={{ backgroundColor: tab.pillarColor }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
