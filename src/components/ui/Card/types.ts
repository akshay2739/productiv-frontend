export type PillarName = 'fasting' | 'gym' | 'meditation' | 'retention';

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  pillarTint?: PillarName;
}
