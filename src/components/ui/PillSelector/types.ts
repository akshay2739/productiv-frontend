export interface PillOption {
  value: string;
  label: string;
}

export interface PillSelectorProps {
  options: PillOption[];
  selectedValue: string;
  onChange: (value: string) => void;
  pillarColor?: string;
  className?: string;
}
