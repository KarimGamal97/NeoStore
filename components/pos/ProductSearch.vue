<template>
  <div class="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
    <div class="relative">
      <span class="absolute inset-y-0 right-3 flex items-center text-slate-400">🔍</span>
      <input 
        type="text" 
        :placeholder="$t('pos.searchPlaceholder')"
        class="w-full pr-10 pl-4 py-3 bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
      />
    </div>
  </div>
</template>