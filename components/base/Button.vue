<template>
  <button
    v-bind="$attrs"
    :class="[
      'flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none',
      variant === 'primary' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700' : '',
      variant === 'dark' ? 'bg-slate-900 text-white hover:bg-black' : '',
      variant === 'ghost' ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : ''
    ]"
  >
    <slot name="icon" />
    <slot />
  </button>
</template>

<script setup>
defineProps({
  variant: { type: String, default: 'primary' }
})
</script>