<template>
  <div class="bg-gradient-to-br from-slate-800 to-slate-950 p-8 rounded-3xl text-white shadow-2xl">
    <div class="flex justify-between items-start mb-8">
      <div>
        <p class="text-slate-400 text-xs font-black uppercase tracking-widest">{{ $t('finance.cashDrawer') }}</p>
        <h3 class="text-4xl font-black mt-2 text-blue-400">{{ cashDrawer }} <span class="text-lg">ج.م</span></h3>
      </div>
      <div class="bg-white/10 p-4 rounded-2xl">💰</div>
    </div>

    <div class="space-y-4">
      <div class="space-y-2">
        <label class="text-[10px] text-slate-500 font-bold uppercase">{{ $t('finance.transferAmount') }}</label>
        <input 
          v-model="amount"
          type="number" 
          class="w-full bg-white/5 border border-white/10 p-4 rounded-xl outline-none focus:border-blue-500 transition"
          placeholder="0.00"
        />
      </div>
      <button 
        @click="handleTransfer"
        class="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-xl font-bold transition shadow-lg shadow-blue-600/20"
      >
        {{ $t('finance.confirmTransfer') }}
      </button>
    </div>
  </div>
</template>

<script setup>
const { cashDrawer, transferToAdmin } = useFinance()
const amount = ref(0)

const handleTransfer = () => {
  transferToAdmin(amount.value)
  amount.value = 0
}
</script>