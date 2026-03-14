export interface Tab {
  route: string;
  label: string;
  icon: string;
  pillarColor?: string;
}

export interface TabBarProps {
  tabs: Tab[];
  activeRoute: string;
  className?: string;
}
