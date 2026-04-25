<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
    <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
      <div>
        <p class="text-slate-500 text-sm font-bold">{{ $t('inventory.stats.totalItems') }}</p>
        <h3 class="text-3xl font-black text-slate-800 mt-1">128</h3>
      </div>
      <div class="text-3xl bg-blue-50 p-4 rounded-xl text-blue-600">📦</div>
    </div>
    
    <div class="bg-white p-6 rounded-2xl border border-red-50 shadow-sm flex items-center justify-between">
      <div>
        <p class="text-red-500 text-sm font-bold">{{ $t('inventory.stats.lowStock') }}</p>
        <h3 class="text-3xl font-black text-red-600 mt-1">4</h3>
      </div>
      <div class="text-3xl bg-red-50 p-4 rounded-xl text-red-600">⚠️</div>
    </div>
  </div>
</template>