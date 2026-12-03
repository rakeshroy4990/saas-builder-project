/**
 * Section menus (dashboard, prescriptions, profile).
 * Phone: one horizontal row. Each control is an icon with its name underneath.
 * lg+: vertical sidebar with words.
 */
export const sectionNavShell =
  'col-span-12 flex min-w-0 flex-row flex-nowrap items-stretch gap-1 overflow-x-auto overscroll-x-contain rounded-2xl border border-line bg-surface p-1.5 shadow-tile [-webkit-overflow-scrolling:touch] lg:col-span-2 lg:flex-col lg:items-stretch lg:gap-2 lg:overflow-visible lg:p-2';

export const sectionNavItemActive =
  'icon-nav inline-flex h-auto w-auto shrink-0 flex-col items-center justify-center gap-0.5 rounded-2xl bg-brand-600 px-2.5 py-1.5 text-white shadow-sm shadow-brand-900/10 lg:h-auto lg:w-full lg:min-h-11 lg:flex-row lg:justify-start lg:rounded-full lg:px-4 lg:py-2.5 lg:text-left lg:text-sm lg:font-semibold lg:leading-snug lg:whitespace-normal';

export const sectionNavItemInactive =
  'icon-nav inline-flex h-auto w-auto shrink-0 flex-col items-center justify-center gap-0.5 rounded-2xl px-2.5 py-1.5 text-ink-800 transition-colors hover:bg-brand-50 hover:text-brand-800 lg:h-auto lg:w-full lg:min-h-11 lg:flex-row lg:justify-start lg:rounded-full lg:px-4 lg:py-2.5 lg:text-left lg:text-sm lg:font-medium lg:leading-snug lg:whitespace-normal';
