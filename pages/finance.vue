<template>
  <div class="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
    <div class="md:col-span-1 space-y-6">
      <FinanceCashManager />
      <FinanceTransferHistory />
    </div>

    <div class="md:col-span-2">
      <div class="bg-white p-6 rounded-2xl border border-slate-100 min-h-[400px]">
        <h3 class="text-xl font-black text-slate-800 mb-6">{{ $t('finance.customers.title') }}</h3>
        <p class="text-slate-400 text-center py-20 underline decoration-blue-200">
            Coming Soon: Customer Ledger Table
        </p>
      </div>
    </div>
  </div>
</template>