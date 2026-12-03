<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { usePopupStore } from '../../store/usePopupStore';
import { useAppStore } from '../../store/useAppStore';
import { pinia } from '../../store/pinia';

const popupStore = usePopupStore(pinia);
const appStore = useAppStore(pinia);

const isLoggedIn = computed(() => {
  const userId = String(appStore.getData('hospital', 'AuthSession')?.userId ?? '').trim();
  return userId.length > 0;
});

const isAdmin = computed(() => {
  const role = String(appStore.getData('hospital', 'AuthSession')?.role ?? '').trim().toUpperCase();
  return role === 'ADMIN';
});

/** Same source as `DynChat` incoming requests — admins only. */
const incomingSupportRequestCount = computed(() => {
  if (!isLoggedIn.value || !isAdmin.value) return 0;
  const chat = (appStore.getData('hospital', 'Chat') ?? {}) as Record<string, unknown>;
  const arr = chat.supportRequests;
  return Array.isArray(arr) ? arr.length : 0;
});

const badgeText = computed(() => {
  const n = incomingSupportRequestCount.value;
  if (n > 99) return '99+';
  return String(n);
});

const isChatOpen = computed(() => popupStore.isOpen && popupStore.pageId === 'chat-popup');

/** Hide while a sheet is open or the keyboard is up, so the button never covers a field. */
const fieldFocused = ref(false);
let blurTimer = 0;

const isField = (target: EventTarget | null): boolean => {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
};

const onFocusIn = (event: FocusEvent) => {
  if (!isField(event.target)) return;
  window.clearTimeout(blurTimer);
  fieldFocused.value = true;
};

const onFocusOut = () => {
  window.clearTimeout(blurTimer);
  blurTimer = window.setTimeout(() => {
    fieldFocused.value = false;
  }, 120);
};

onMounted(() => {
  document.addEventListener('focusin', onFocusIn);
  document.addEventListener('focusout', onFocusOut);
});

onUnmounted(() => {
  document.removeEventListener('focusin', onFocusIn);
  document.removeEventListener('focusout', onFocusOut);
  window.clearTimeout(blurTimer);
});

const suppressFab = computed(() => {
  if (isChatOpen.value) return false;
  return fieldFocused.value || popupStore.isOpen;
});

const fabAriaLabel = computed(() => {
  const n = incomingSupportRequestCount.value;
  const pending = n > 0 ? `, ${n} pending support ${n === 1 ? 'request' : 'requests'}` : '';
  if (isChatOpen.value) return `Close chat${pending}`;
  return n > 0 ? `Open chat${pending}` : 'Open chat';
});

const openChat = () => {
  if (!isLoggedIn.value) {
    popupStore.open({ packageName: 'hospital', pageId: 'login-popup', title: 'Login' });
    return;
  }
  popupStore.open({ packageName: 'hospital', pageId: 'chat-popup', title: 'Health Assistant' });
};

const onFabClick = () => {
  if (isChatOpen.value) {
    popupStore.close();
    return;
  }
  openChat();
};
</script>

<template>
  <button
    v-show="!suppressFab"
    id="hospital-chat-fab"
    type="button"
    class="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-xl shadow-brand-900/25 ring-4 ring-surface transition hover:-translate-y-0.5 hover:from-brand-600 hover:to-brand-800 focus:outline-none focus-visible:ring-brand-200 sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
    :aria-label="fabAriaLabel"
    @click="onFabClick"
  >
    <span
      v-if="incomingSupportRequestCount > 0"
      class="pointer-events-none absolute right-0 top-0 z-10 flex min-h-5 min-w-5 translate-x-1 -translate-y-1 items-center justify-center rounded-full border-2 border-white bg-amber-600 px-1 text-[11px] font-bold leading-none text-white shadow-md tabular-nums"
      aria-hidden="true"
    >
      {{ badgeText }}
    </span>
    <span
      class="pointer-events-none absolute -left-2 -top-2 rounded-full border border-white/70 bg-white/90 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-brand-700"
      aria-hidden="true"
    >
      AI
    </span>
    <!-- Closed: message bubble icon -->
    <svg
      v-if="!isChatOpen"
      viewBox="0 0 24 24"
      class="h-7 w-7"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Zm0 14H5.17L4 17.17V4h16v12Z"
      />
      <path d="M7 7h10v2H7V7Zm0 4h7v2H7v-2Z" />
    </svg>

    <!-- Open: arrow-up icon to collapse the widget -->
    <svg
      v-else
      viewBox="0 0 24 24"
      class="h-7 w-7"
      fill="none"
      stroke="currentColor"
      stroke-width="2.4"
      aria-hidden="true"
    >
      <path d="M12 5v14" stroke-linecap="round" />
      <path d="M6.5 10.5 12 5l5.5 5.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </button>
</template>

