<template>
  <div class="flex h-screen bg-slate-50 font-cairo" dir="rtl">
    <LayoutAppSidebar />

    <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
      <header class="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-10">
        <h2 class="text-sm font-bold text-slate-400 uppercase tracking-widest ">
          NeoStore Management System
        </h2>
        <div class="flex items-center gap-6">
          <span class="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full uppercase">
            v1.0.0 Stable
          </span>
        </div>
      </header>

      <main class="flex-1 overflow-y-auto p-6 bg-[#f8fafc]">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
const currentTime = new Date().toLocaleDateString('ar-EG', {
  weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
});
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap');

body {
  font-family: 'Cairo', sans-serif;
}

.router-link-active {
  @apply bg-blue-600 text-white hover:bg-blue-700 shadow-md;
}
</style>