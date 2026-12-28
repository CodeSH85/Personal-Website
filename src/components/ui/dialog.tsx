import {
  Dialog as AriaDialog,
  DialogTrigger as AriaDialogTrigger,
  Heading as AriaHeading,
  Modal as AriaModal,
  ModalOverlay as AriaModalOverlay,
  type DialogProps as AriaDialogProps,
  type HeadingProps as AriaHeadingProps,
  type ModalOverlayProps as AriaModalOverlayProps,
} from 'react-aria-components';
import { cn } from '@/lib/cn';

export const DialogTrigger = AriaDialogTrigger;

export interface ModalSheetProps extends Omit<AriaModalOverlayProps, 'className'> {
  className?: string;
  modalClassName?: string;
}

export function ModalSheet({
  className,
  modalClassName,
  children,
  ...props
}: ModalSheetProps) {
  return (
    <AriaModalOverlay
      {...props}
      className={cn(
        'fixed inset-0 z-50 flex justify-end bg-background/80',
        className,
      )}
    >
      <AriaModal
        className={cn(
          'h-full w-full max-w-sm border-l border-border bg-background text-foreground outline-none',
          modalClassName,
        )}
      >
        {children}
      </AriaModal>
    </AriaModalOverlay>
  );
}

export interface DialogProps extends Omit<AriaDialogProps, 'className'> {
  className?: string;
}

export function Dialog({ className, ...props }: DialogProps) {
  return (
    <AriaDialog
      {...props}
      className={cn('flex h-full flex-col outline-none', className)}
    />
  );
}

export interface DialogHeadingProps extends Omit<AriaHeadingProps, 'className'> {
  className?: string;
}

export function DialogHeading({ className, ...props }: DialogHeadingProps) {
  return (
    <AriaHeading
      slot="title"
      {...props}
      className={cn('font-mono text-xs uppercase tracking-[0.08em] text-foreground', className)}
    />
  );
}
