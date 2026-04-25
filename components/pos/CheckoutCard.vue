<template>
  <div class="bg-slate-900 text-white p-6 rounded-2xl shadow-xl space-y-4">
    <div class="flex justify-between items-center">
      <span class="text-slate-400">{{ $t('pos.total') }}</span>
      <span class="text-3xl font-black text-blue-400">{{ subTotal }} ج.م</span>
    </div>
    <button class="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-xl font-bold text-lg transition-transform active:scale-95 shadow-lg shadow-blue-600/20">
      {{ $t('pos.pay') }}
    </button>
  </div>
</template>

<script setup>
const { subTotal } = usePos()
</script>