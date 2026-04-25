<template>
  <div class="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
    <h3 class="text-lg font-bold text-slate-800 mb-6">{{ $t('procurement.newOrder') }}</h3>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <div class="space-y-2">
        <label class="text-xs font-black text-slate-400 uppercase tracking-widest">
          {{ $t('procurement.supplier') }}
        </label>
        <select class="w-full p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
          <option value="">{{ $t('procurement.form.selectSupplier') }}</option>
          <option value="1">مصنع نسيج القاهرة</option>
          <option value="2">مورد الأقمشة العالمي</option>
        </select>
      </div>

      <div class="space-y-2">
        <label class="text-xs font-black text-slate-400 uppercase tracking-widest">
          {{ $t('procurement.orderDate') }}
        </label>
        <input type="date" class="w-full p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
      </div>
    </div>

    <div class="bg-slate-50 p-6 rounded-xl border border-dashed border-slate-200 text-center">
      <p class="text-slate-500 text-sm mb-4">{{ $t('procurement.form.addItems') }}</p>
      <button class="text-blue-600 font-bold text-sm">+ إضافة صنف</button>
    </div>

    <div class="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center">
      <div class="text-slate-400">
        {{ $t('procurement.totalCost') }}: <span class="text-2xl font-black text-slate-800">0 ج.م</span>
      </div>
      <button class="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-black transition">
        {{ $t('procurement.saveOrder') }}
      </button>
    </div>
  </div>
</template>