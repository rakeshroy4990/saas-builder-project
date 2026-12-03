<script setup lang="ts">
defineProps<{ name: string }>();
</script>

<template>
  <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <template v-if="name === 'calendar'">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M8 3.5v3M16 3.5v3M3.5 10h17" stroke-linecap="round" />
    </template>
    <template v-else-if="name === 'chart'">
      <path d="M4 19.5h16" stroke-linecap="round" />
      <path d="M7 16V11M12 16V7M17 16v-4" stroke-linecap="round" />
    </template>
    <template v-else-if="name === 'clock'">
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4.5l3 2" stroke-linecap="round" stroke-linejoin="round" />
    </template>
    <template v-else-if="name === 'shield'">
      <path d="M12 3.5 19 6.5v5.2c0 4.2-2.8 7.2-7 8.8-4.2-1.6-7-4.6-7-8.8V6.5L12 3.5Z" stroke-linejoin="round" />
    </template>
    <template v-else-if="name === 'device'">
      <rect x="7" y="3.5" width="10" height="17" rx="2" />
      <path d="M11 17.5h2" stroke-linecap="round" />
    </template>
    <template v-else-if="name === 'growth'">
      <path d="M4 18h16" stroke-linecap="round" />
      <path d="M6 15c2-4 3.2-6 5-6s2.5 3 4 3 2.2-1.5 3-3" stroke-linecap="round" stroke-linejoin="round" />
    </template>
    <template v-else-if="name === 'pulse'">
      <path d="M3 12h4l2-5 3 10 2-5h7" stroke-linecap="round" stroke-linejoin="round" />
    </template>
    <template v-else-if="name === 'clipboard'">
      <rect x="6" y="4.5" width="12" height="16" rx="2" />
      <path d="M9 4.5h6v2H9v-2ZM8.5 12l2 2 4-4" stroke-linecap="round" stroke-linejoin="round" />
    </template>
    <template v-else-if="name === 'pill'">
      <rect x="3.5" y="9" width="17" height="6" rx="3" transform="rotate(-35 12 12)" />
      <path d="M12 8.2 15.2 15" stroke-linecap="round" />
    </template>
    <template v-else-if="name === 'user'">
      <circle cx="12" cy="8.5" r="3" />
      <path d="M5.5 19c1.2-3 3.4-4.5 6.5-4.5s5.3 1.5 6.5 4.5" stroke-linecap="round" />
    </template>
    <template v-else-if="name === 'userOff'">
      <circle cx="12" cy="8.5" r="3" />
      <path d="M6 19c1-2.4 2.6-3.8 5-4.3M18 18.5 5.5 8" stroke-linecap="round" />
    </template>
    <template v-else-if="name === 'eye'">
      <path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12Z" stroke-linejoin="round" />
      <circle cx="12" cy="12" r="2.5" />
    </template>
    <template v-else-if="name === 'upload'">
      <path d="M12 16V6M8 9.5 12 5.5l4 4" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M5 19h14" stroke-linecap="round" />
    </template>
    <template v-else-if="name === 'grid'">
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" />
    </template>
    <template v-else-if="name === 'file'">
      <path d="M7 3.5h7l4 4V20.5H7v-17Z" stroke-linejoin="round" />
      <path d="M14 3.5v4h4M9 13h6M9 16.5h4" stroke-linecap="round" />
    </template>
    <template v-else-if="name === 'spark'">
      <path d="M12 3.5 13.6 9 19 10.5 13.6 12 12 17.5 10.4 12 5 10.5 10.4 9 12 3.5Z" stroke-linejoin="round" />
      <path d="M18 15.5 18.7 17.3 20.5 18 18.7 18.7 18 20.5 17.3 18.7 15.5 18 17.3 17.3 18 15.5Z" stroke-linejoin="round" />
    </template>
  </svg>
</template>
