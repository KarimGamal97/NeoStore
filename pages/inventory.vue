<template>
  <div class="max-w-6xl mx-auto">
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-2xl font-black text-slate-800">{{ $t('inventory.title') }}</h1>
      <button class="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition">
        + {{ $t('inventory.addProduct') }}
      </button>
    </div>

    <InventoryStatCards />

    <InventoryTable />
  </div>
</template>