'use client';

import { usePathname } from 'next/navigation';
import { TabBar } from '@/components/ui/TabBar';
import { PILLAR_CONFIGS, PILLAR_COLORS } from '@/constants/pillars';
import { APP_ROUTES } from '@/constants/routes';
import type { PillarType } from '@/types/api';

const tabs = [
  {
    route: APP_ROUTES.HOME,
    label: 'Home',
    icon: '🏠',
  },
  ...PILLAR_CONFIGS.map((config) => ({
    route: config.route,
    label: config.name,
    icon: config.icon,
    pillarColor: PILLAR_COLORS[config.type as PillarType],
  })),
];

export function AppTabBar() {
  const pathname = usePathname();

  return <TabBar tabs={tabs} activeRoute={pathname} />;
}
