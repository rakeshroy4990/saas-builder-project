<script setup lang="ts">
import { computed, type Component } from 'vue';
import { useI18n } from 'vue-i18n';
import { BusyIndicatorRegistry } from '@saas-builder/vue-async-ui';
import { resolveStyle } from '../../core/engine/StyleResolver';
import { DISABLED_NATIVE_CONTROL_CLASSES } from '../../core/theme/disabledControlChrome';
import type { ActionConfig } from '../../core/types/ActionConfig';
import type { StyleConfig } from '../../core/types/StyleConfig';
import NavGlyph from './NavGlyph.vue';

/** Phone menus: icon plus a short caption. The full name stays on the control for press-and-hold and screen readers. */
const NAV_ICON_BY_KEY: Record<string, { icon: string; caption: string }> = {
  'dashboard.nav.appointments': { icon: 'calendar', caption: 'nav.iconCaption.appointments' },
  'dashboard.nav.analytics': { icon: 'chart', caption: 'nav.iconCaption.analytics' },
  'dashboard.nav.workingSlots': { icon: 'clock', caption: 'nav.iconCaption.workingSlots' },
  'dashboard.nav.administration': { icon: 'shield', caption: 'nav.iconCaption.administration' },
  'dashboard.nav.devices': { icon: 'device', caption: 'nav.iconCaption.devices' },
  'dashboard.nav.growth': { icon: 'growth', caption: 'nav.iconCaption.growth' },
  'dashboard.nav.triage': { icon: 'pulse', caption: 'nav.iconCaption.triage' },
  'dashboard.nav.validatePrescription': { icon: 'clipboard', caption: 'nav.iconCaption.validatePrescription' },
  'dashboard.nav.recommendedDosage': { icon: 'pill', caption: 'nav.iconCaption.recommendedDosage' },
  'prescriptions.nav.view': { icon: 'eye', caption: 'nav.iconCaption.viewPrescription' },
  'prescriptions.nav.upload': { icon: 'upload', caption: 'nav.iconCaption.uploadPrescription' },
  'nav.profile': { icon: 'user', caption: 'nav.iconCaption.profile' },
  'nav.inactiveAccount': { icon: 'userOff', caption: 'nav.iconCaption.inactiveAccount' },
  'nav.dashboard': { icon: 'grid', caption: 'nav.iconCaption.dashboard' },
  'nav.analytics': { icon: 'chart', caption: 'nav.iconCaption.analytics' },
  'nav.prescription': { icon: 'file', caption: 'nav.iconCaption.prescription' },
  'nav.aiDiagnosis': { icon: 'spark', caption: 'nav.iconCaption.aiDiagnosis' }
};

interface ButtonConfig {
  text?: string;
  i18nKey?: string;
  /** Shown next to the busy spinner while `actionPending` (defaults to `text` so controls stay readable). */
  pendingLabel?: string;
  /** Icon-only or leading icon when `text` is empty. */
  iconPreset?: 'google' | 'home';
  /** When true, label wraps instead of truncating with an ellipsis (sidebar nav). */
  wrapLabel?: boolean;
  /** `start` pins the label to the left of a full-width row (phone menus). */
  alignLabel?: 'start' | 'center';
  trailingVisual?: 'chevron-down' | 'chevron-right';
  disabled?: boolean;
  hiddenWhenEmptyText?: boolean;
  title?: string;
  styles?: StyleConfig;
  click?: ActionConfig;
  /** Set by DynamicComponent while the click action chain is in flight */
  actionPending?: boolean;
  /** Registry id, default `dots` */
  busyAnimation?: string;
}

const props = defineProps<{ config?: ButtonConfig; htmlId?: string }>();
const { t } = useI18n();
const emit = defineEmits<{
  action: [event: { action?: ActionConfig; payload?: Record<string, unknown> }];
}>();

const busyIndicator = computed((): Component | null => {
  if (!props.config?.actionPending) return null;
  const id = props.config.busyAnimation;
  return BusyIndicatorRegistry.resolve(typeof id === 'string' ? id : undefined) ?? null;
});

const isDisabled = computed(() => !!(props.config?.disabled || props.config?.actionPending));

const classes = computed(() => [
  resolveStyle(props.config?.styles),
  DISABLED_NATIVE_CONTROL_CLASSES,
  props.config?.actionPending ? 'cursor-wait' : props.config?.iconPreset === 'home' ? 'cursor-pointer' : ''
]);

/** Sidebar and phone section chips opt into wrapping via `wrapLabel` or `whitespace-normal`. */
const labelWraps = computed(
  () =>
    Boolean(props.config?.wrapLabel || props.config?.alignLabel === 'start') ||
    String(classes.value).includes('whitespace-normal')
);

const navIcon = computed(() => {
  if (!String(classes.value).includes('icon-nav')) return null;
  const key = String(props.config?.i18nKey ?? '').trim();
  return NAV_ICON_BY_KEY[key] ?? null;
});

const navIconName = computed(() => navIcon.value?.icon ?? '');

const navCaption = computed(() => (navIcon.value ? t(navIcon.value.caption) : ''));

const shouldRender = computed(() => {
  if (!props.config?.hiddenWhenEmptyText) return true;
  const hasText = String(props.config?.text ?? '').trim().length > 0;
  const hasIcon = props.config?.iconPreset === 'google' || props.config?.iconPreset === 'home';
  return hasText || hasIcon;
});

const buttonAriaLabel = computed((): string | undefined => {
  const preset = props.config?.iconPreset;
  const text = String(props.config?.text ?? '').trim();
  if (preset === 'google' && !text) {
    return props.config?.title?.trim() || 'Sign in with Google';
  }
  if (preset === 'home' && !text) {
    return props.config?.title?.trim() || 'Home';
  }
  return undefined;
});

const onClick = () => {
  if (isDisabled.value) return;
  emit('action', { action: props.config?.click, payload: {} });
};
</script>

<template>
  <button
    v-if="shouldRender"
    :id="htmlId"
    type="button"
    :class="classes"
    :disabled="isDisabled"
    :title="config?.title || (navIconName ? config?.text : undefined)"
    :aria-label="buttonAriaLabel"
    :aria-busy="config?.actionPending ? 'true' : undefined"
    @click="onClick"
  >
    <span
      v-if="config?.actionPending && busyIndicator"
      class="inline-flex min-h-[1.25em] min-w-0 max-w-full items-center justify-center gap-2"
    >
      <component :is="busyIndicator" class="shrink-0" aria-hidden="true" />
      <span
        class="min-w-0 text-left"
        :class="labelWraps ? 'whitespace-normal break-words' : 'truncate'"
      >{{
        String(config?.pendingLabel ?? config?.text ?? 'Please wait…').trim() || 'Please wait…'
      }}</span>
    </span>
    <span
      v-else-if="config?.iconPreset === 'home'"
      class="pointer-events-none inline-flex items-center justify-center"
      aria-hidden="true"
    >
      <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
        />
      </svg>
    </span>
    <span
      v-else-if="config?.iconPreset === 'google'"
      class="inline-flex items-center justify-center gap-3"
    >
      <span class="inline-flex shrink-0" aria-hidden="true">
        <svg class="h-6 w-6" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
          <path
            fill="#FFC107"
            d="M43.611 20.083H42V20H24v8h11.303C33.376 32.658 29.288 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
          />
          <path
            fill="#FF3D00"
            d="m6.306 14.691 6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
          />
          <path
            fill="#4CAF50"
            d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.86 11.86 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
          />
          <path
            fill="#1976D2"
            d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
          />
        </svg>
      </span>
      <span v-if="String(config?.text ?? '').trim().length > 0">{{ config?.text }}</span>
    </span>
    <span
      v-else
      class="inline-flex min-w-0 max-w-full items-center gap-1"
      :class="
        navIconName
          ? 'flex-col items-center gap-0.5 lg:w-full lg:flex-row lg:justify-start lg:gap-1 lg:text-left'
          : labelWraps
            ? 'w-full justify-start text-left'
            : ''
      "
    >
      <NavGlyph v-if="navIconName" :name="navIconName" class="shrink-0 lg:hidden" />
      <span
        v-if="navIconName"
        class="whitespace-nowrap text-[10px] font-semibold leading-none lg:hidden"
        aria-hidden="true"
      >{{ navCaption }}</span>
      <span
        class="min-w-0"
        :class="
          navIconName
            ? 'sr-only lg:not-sr-only lg:inline lg:whitespace-normal lg:break-words lg:text-left'
            : labelWraps
              ? 'whitespace-normal break-words text-left'
              : 'truncate'
        "
      >{{ config?.text ?? '' }}</span>
      <svg
        v-if="!navIconName && config?.trailingVisual === 'chevron-down'"
        class="h-4 w-4 shrink-0 text-ink-500 opacity-80"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fill-rule="evenodd"
          d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.24 4.5a.75.75 0 01-1.08 0L5.25 8.27a.75.75 0 01.02-1.06z"
          clip-rule="evenodd"
        />
      </svg>
      <svg
        v-else-if="!navIconName && config?.trailingVisual === 'chevron-right'"
        class="ml-auto h-4 w-4 shrink-0 text-ink-400"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fill-rule="evenodd"
          d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
          clip-rule="evenodd"
        />
      </svg>
    </span>
  </button>
</template>
