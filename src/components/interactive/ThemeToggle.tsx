import { useSyncExternalStore } from 'react';
import type { Key } from 'react-aria-components';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { applyTheme, isTheme, readDocumentTheme, type Theme } from '@/lib/theme';

const THEME_CHANGE_EVENT = 'site:theme-change';

function subscribeTheme(onStoreChange: () => void): () => void {
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
  };
}

function getServerThemeSnapshot(): Theme {
  return 'dark';
}

export interface ThemeToggleProps {
  ariaLabel: string;
  darkLabel: string;
  lightLabel: string;
}

export function ThemeToggle({ ariaLabel, darkLabel, lightLabel }: ThemeToggleProps) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    readDocumentTheme,
    getServerThemeSnapshot,
  );

  function handleSelectionChange(keys: Set<Key>) {
    const selected = keys.values().next().value;
    if (!isTheme(selected) || selected === theme) {
      return;
    }
    applyTheme(selected);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }

  return (
    <ToggleGroup
      aria-label={ariaLabel}
      selectionMode="single"
      disallowEmptySelection
      selectedKeys={new Set<Key>([theme])}
      onSelectionChange={handleSelectionChange}
    >
      <ToggleGroupItem id="dark">{darkLabel}</ToggleGroupItem>
      <ToggleGroupItem id="light">{lightLabel}</ToggleGroupItem>
    </ToggleGroup>
  );
}
