export type ButtonVariant = 'primary' | 'secondary' | 'danger';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: ButtonVariant;
  pillarColor?: string;
  fullWidth?: boolean;
  isLoading?: boolean;
  className?: string;
}
