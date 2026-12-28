import type { Key } from 'react-aria-components';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { switchLocalePath, type Locale } from '@/i18n/config';

export interface LocaleToggleProps {
  locale: Locale;
  currentPathname: string;
  ariaLabel: string;
}

function isLocale(value: unknown): value is Locale {
  return value === 'en' || value === 'zh-tw';
}

export function LocaleToggle({ locale, currentPathname, ariaLabel }: LocaleToggleProps) {
  function handleSelectionChange(keys: Set<Key>) {
    const selected = keys.values().next().value;
    if (!isLocale(selected) || selected === locale) {
      return;
    }
    const targetPath = switchLocalePath(currentPathname, selected);
    window.location.assign(targetPath);
  }

  return (
    <ToggleGroup
      aria-label={ariaLabel}
      selectionMode="single"
      disallowEmptySelection
      selectedKeys={new Set<Key>([locale])}
      onSelectionChange={handleSelectionChange}
    >
      <ToggleGroupItem id="en">EN</ToggleGroupItem>
      <ToggleGroupItem id="zh-tw">繁</ToggleGroupItem>
    </ToggleGroup>
  );
}
