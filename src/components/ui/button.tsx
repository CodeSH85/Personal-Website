import { cva, type VariantProps } from 'class-variance-authority';
import {
  Button as AriaButton,
  Link as AriaLink,
  type ButtonProps as AriaButtonProps,
  type LinkProps as AriaLinkProps,
} from 'react-aria-components';
import { cn } from '@/lib/cn';

export const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[2px] font-mono text-xs uppercase tracking-[0.08em] transition-colors',
    'outline-none focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ring',
    'disabled:pointer-events-none disabled:opacity-40 cursor-pointer',
  ],
  {
    variants: {
      variant: {
        primary:
          'border border-foreground bg-foreground text-background hover:bg-foreground/90 pressed:bg-foreground/80',
        outline:
          'border border-border bg-transparent text-foreground hover:border-foreground hover:bg-surface pressed:bg-surface',
        ghost:
          'border border-transparent bg-transparent text-muted-foreground hover:text-foreground hover:bg-surface pressed:bg-surface',
      },
      size: {
        sm: 'h-8 px-3',
        md: 'h-10 px-4',
        lg: 'h-11 px-5',
        icon: 'h-9 w-9 p-0',
      },
    },
    defaultVariants: {
      variant: 'outline',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends Omit<AriaButtonProps, 'className'>,
    VariantProps<typeof buttonVariants> {
  className?: string;
}

export function Button({
  variant = 'outline',
  size = 'md',
  className,
  ...props
}: ButtonProps) {
  return (
    <AriaButton
      {...props}
      className={cn(buttonVariants({ variant, size }), className)}
    />
  );
}

export interface ButtonLinkProps
  extends Omit<AriaLinkProps, 'className'>,
    VariantProps<typeof buttonVariants> {
  className?: string;
}

export function ButtonLink({
  variant = 'outline',
  size = 'md',
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <AriaLink
      {...props}
      className={cn(buttonVariants({ variant, size }), className)}
    />
  );
}
