import {
  ToggleButton as AriaToggleButton,
  ToggleButtonGroup as AriaToggleButtonGroup,
  type ToggleButtonGroupProps as AriaToggleButtonGroupProps,
  type ToggleButtonProps as AriaToggleButtonProps,
} from 'react-aria-components';
import { cn } from '@/lib/cn';

export interface ToggleGroupProps extends Omit<AriaToggleButtonGroupProps, 'className'> {
  className?: string;
}

export function ToggleGroup({ className, ...props }: ToggleGroupProps) {
  return (
    <AriaToggleButtonGroup
      {...props}
      className={cn(
        'inline-flex items-center border border-border bg-surface-subtle p-0.5 rounded-[2px]',
        className,
      )}
    />
  );
}

export interface ToggleGroupItemProps extends Omit<AriaToggleButtonProps, 'className'> {
  className?: string;
}

export function ToggleGroupItem({ className, ...props }: ToggleGroupItemProps) {
  return (
    <AriaToggleButton
      {...props}
      className={cn(
        'inline-flex h-7 items-center justify-center rounded-[1px] px-2.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer',
        'text-muted-foreground hover:text-foreground',
        'selected:bg-foreground selected:text-background',
        'outline-none focus-visible:outline-1 focus-visible:outline-offset-1 focus-visible:outline-ring',
        className,
      )}
    />
  );
}
