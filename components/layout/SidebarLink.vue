<template>
  <NuxtLink 
    :to="to" 
    class="flex items-center gap-3 p-3 rounded-lg transition-all duration-200 group"
    active-class="bg-blue-600 text-white shadow-lg shadow-blue-900/20"
    inactive-class="text-slate-400 hover:bg-slate-800 hover:text-slate-100"
  >
    <slot name="icon" />
    <span class="font-medium text-sm">
      <slot />
    </span>
  </NuxtLink>
</template>

<script setup>
defineProps({
  to: { type: String, required: true }
})
</script>