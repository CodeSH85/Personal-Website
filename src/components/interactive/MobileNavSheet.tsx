import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogHeading, DialogTrigger, ModalSheet } from '@/components/ui/dialog';
import { LocaleToggle } from '@/components/interactive/LocaleToggle';
import { ThemeToggle } from '@/components/interactive/ThemeToggle';
import type { Locale } from '@/i18n/config';

export interface NavItem {
  index: string;
  label: string;
  href: string;
  active: boolean;
}

export interface MobileNavSheetProps {
  locale: Locale;
  currentPathname: string;
  navItems: readonly NavItem[];
  menuOpenLabel: string;
  menuCloseLabel: string;
  menuTitle: string;
  languageLabel: string;
  themeLabel: string;
  darkLabel: string;
  lightLabel: string;
}

export function MobileNavSheet({
  locale,
  currentPathname,
  navItems,
  menuOpenLabel,
  menuCloseLabel,
  menuTitle,
  languageLabel,
  themeLabel,
  darkLabel,
  lightLabel,
}: MobileNavSheetProps) {
  return (
    <DialogTrigger>
      <Button variant="outline" size="icon" aria-label={menuOpenLabel}>
        <Menu className="h-4 w-4" aria-hidden="true" />
      </Button>
      <ModalSheet isDismissable>
        <Dialog aria-label={menuTitle}>
          {({ close }) => (
            <>
              <div className="flex h-14 items-center justify-between border-b border-border px-6">
                <DialogHeading>{menuTitle}</DialogHeading>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={menuCloseLabel}
                  onPress={close}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
              <nav className="flex-1 divide-y divide-border border-b border-border">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={close}
                    className={`flex items-baseline justify-between px-6 py-5 transition-colors hover:bg-surface-subtle ${
                      item.active ? 'text-foreground' : 'text-muted-foreground'
                    }`}
                  >
                    <span className="font-mono text-xs tracking-[0.08em]">{item.index}</span>
                    <span className="text-base font-medium tracking-tight">{item.label}</span>
                  </a>
                ))}
              </nav>
              <div className="flex flex-col gap-5 p-6">
                <div className="flex items-center justify-between">
                  <span className="swiss-label">{languageLabel}</span>
                  <LocaleToggle
                    locale={locale}
                    currentPathname={currentPathname}
                    ariaLabel={languageLabel}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="swiss-label">{themeLabel}</span>
                  <ThemeToggle
                    ariaLabel={themeLabel}
                    darkLabel={darkLabel}
                    lightLabel={lightLabel}
                  />
                </div>
              </div>
            </>
          )}
        </Dialog>
      </ModalSheet>
    </DialogTrigger>
  );
}
