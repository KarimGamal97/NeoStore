<template>
  <div class="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
    <div class="p-6 border-b border-slate-50">
      <h4 class="font-bold text-slate-800">{{ $t('finance.recentTransfers') }}</h4>
    </div>
    <div class="p-4 space-y-3">
      <div v-for="t in transfers" :key="t.id" class="flex justify-between items-center p-4 bg-slate-50 rounded-xl">
        <div>
          <p class="font-bold text-slate-700">{{ t.amount }} ج.م</p>
          <p class="text-[10px] text-slate-400">{{ new Date(t.date).toLocaleString('ar-EG') }}</p>
        </div>
        <span class="text-[10px] bg-amber-100 text-amber-600 px-2 py-1 rounded-full font-black uppercase">
          {{ t.status }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
const { transfers } = useFinance()
</script>