import {
  FieldError as AriaFieldError,
  Input as AriaInput,
  Label as AriaLabel,
  TextArea as AriaTextArea,
  TextField as AriaTextField,
  type FieldErrorProps as AriaFieldErrorProps,
  type InputProps as AriaInputProps,
  type LabelProps as AriaLabelProps,
  type TextAreaProps as AriaTextAreaProps,
  type TextFieldProps as AriaTextFieldProps,
} from 'react-aria-components';
import { cn } from '@/lib/cn';

export interface TextFieldProps extends Omit<AriaTextFieldProps, 'className'> {
  className?: string;
}

export function TextField({ className, ...props }: TextFieldProps) {
  return <AriaTextField {...props} className={cn('flex flex-col gap-2', className)} />;
}

export interface LabelProps extends Omit<AriaLabelProps, 'className'> {
  className?: string;
}

export function Label({ className, ...props }: LabelProps) {
  return (
    <AriaLabel
      {...props}
      className={cn(
        'font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground',
        className,
      )}
    />
  );
}

export interface InputProps extends Omit<AriaInputProps, 'className'> {
  className?: string;
}

export function Input({ className, ...props }: InputProps) {
  return (
    <AriaInput
      {...props}
      className={cn(
        'h-10 w-full rounded-[2px] border border-border bg-surface-subtle px-3 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors',
        'outline-none focus:border-foreground invalid:border-foreground',
        'disabled:opacity-40',
        className,
      )}
    />
  );
}

export interface TextAreaProps extends Omit<AriaTextAreaProps, 'className'> {
  className?: string;
}

export function TextArea({ className, ...props }: TextAreaProps) {
  return (
    <AriaTextArea
      {...props}
      className={cn(
        'min-h-32 w-full resize-y rounded-[2px] border border-border bg-surface-subtle px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors',
        'outline-none focus:border-foreground invalid:border-foreground',
        'disabled:opacity-40',
        className,
      )}
    />
  );
}

export interface FieldErrorProps extends Omit<AriaFieldErrorProps, 'className'> {
  className?: string;
}

export function FieldError({ className, ...props }: FieldErrorProps) {
  return (
    <AriaFieldError
      {...props}
      className={cn('font-mono text-[11px] text-foreground', className)}
    />
  );
}
