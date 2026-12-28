import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Key } from 'react-aria-components';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import type { WorkDiscipline } from '@/data/works';

export type DisciplineFilter = 'all' | WorkDiscipline;

export interface SerializedWorkRow {
  slug: string;
  index: string;
  year: string;
  discipline: WorkDiscipline;
  disciplineLabel: string;
  title: string;
  summary: string;
  stack: readonly string[];
  href: string;
}

export interface WorksIndexProps {
  items: readonly SerializedWorkRow[];
  filterLabel: string;
  categoryLabels: Record<DisciplineFilter, string>;
  columns: {
    index: string;
    project: string;
    discipline: string;
    stack: string;
    year: string;
  };
  countSuffix: string;
  emptyState: string;
}

function isDisciplineFilter(value: unknown): value is DisciplineFilter {
  return (
    value === 'all' ||
    value === 'engineering' ||
    value === 'design' ||
    value === 'creative-code'
  );
}

const FILTER_ORDER: readonly DisciplineFilter[] = [
  'all',
  'engineering',
  'design',
  'creative-code',
];

export function WorksIndex({
  items,
  filterLabel,
  categoryLabels,
  columns,
  countSuffix,
  emptyState,
}: WorksIndexProps) {
  const [activeFilter, setActiveFilter] = useState<DisciplineFilter>('all');

  const visibleItems =
    activeFilter === 'all'
      ? items
      : items.filter((item) => item.discipline === activeFilter);

  function handleFilterChange(keys: Set<Key>) {
    const selected = keys.values().next().value;
    if (isDisciplineFilter(selected)) {
      setActiveFilter(selected);
    }
  }

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-border px-6 py-5 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <ToggleGroup
          aria-label={filterLabel}
          selectionMode="single"
          disallowEmptySelection
          selectedKeys={new Set<Key>([activeFilter])}
          onSelectionChange={handleFilterChange}
          className="flex-wrap"
        >
          {FILTER_ORDER.map((category) => (
            <ToggleGroupItem key={category} id={category}>
              {categoryLabels[category]}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <p className="swiss-label tabular-nums">
          {String(visibleItems.length).padStart(2, '0')} / {String(items.length).padStart(2, '0')}{' '}
          {countSuffix}
        </p>
      </div>

      <div className="hidden grid-cols-12 border-b border-border px-6 py-3 md:grid lg:px-10">
        <span className="swiss-label col-span-1">{columns.index}</span>
        <span className="swiss-label col-span-5">{columns.project}</span>
        <span className="swiss-label col-span-2">{columns.discipline}</span>
        <span className="swiss-label col-span-3">{columns.stack}</span>
        <span className="swiss-label col-span-1 text-right">{columns.year}</span>
      </div>

      {visibleItems.length === 0 ? (
        <div className="px-6 py-16 text-sm text-muted-foreground lg:px-10">{emptyState}</div>
      ) : (
        <div className="divide-y divide-border">
          {visibleItems.map((item) => (
            <a
              key={item.slug}
              href={item.href}
              className="group grid grid-cols-1 gap-3 px-6 py-7 transition-colors hover:bg-surface-subtle md:grid-cols-12 md:items-baseline md:gap-4 lg:px-10"
            >
              <span className="font-mono text-xs tabular-nums text-muted-foreground md:col-span-1">
                {item.index}
              </span>
              <div className="md:col-span-5">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-medium tracking-tight text-foreground">
                    {item.title}
                  </h2>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground md:col-span-2">
                {item.disciplineLabel}
              </span>
              <span className="font-mono text-xs text-muted-foreground md:col-span-3">
                {item.stack.join(' / ')}
              </span>
              <span className="font-mono text-xs tabular-nums text-muted-foreground md:col-span-1 md:text-right">
                {item.year}
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
