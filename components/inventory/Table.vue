<template>
  <div class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
    <table class="w-full text-right">
      <thead class="bg-slate-50 text-slate-400 text-[10px] uppercase font-black tracking-widest border-b border-slate-100">
        <tr>
          <th class="px-6 py-4">{{ $t('inventory.table.name') }}</th>
          <th class="px-6 py-4">{{ $t('inventory.table.category') }}</th>
          <th class="px-6 py-4">{{ $t('inventory.table.size') }}</th>
          <th class="px-6 py-4 text-center">{{ $t('inventory.table.stock') }}</th>
          <th class="px-6 py-4">{{ $t('inventory.table.price') }}</th>
          <th class="px-6 py-4"></th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-50">
        <tr v-for="product in products" :key="product.id" class="hover:bg-slate-50/50 transition">
          <td class="px-6 py-4 font-bold text-slate-700">{{ product.name }}</td>
          <td class="px-6 py-4"><span class="bg-slate-100 px-2 py-1 rounded text-xs text-slate-500">{{ product.category }}</span></td>
          <td class="px-6 py-4 font-mono text-slate-400">{{ product.size }}</td>
          <td class="px-6 py-4 text-center">
            <span :class="product.stock < 10 ? 'text-red-500 font-bold' : 'text-slate-600'">{{ product.stock }}</span>
          </td>
          <td class="px-6 py-4 font-bold text-blue-600">{{ product.price }} ج.م</td>
          <td class="px-6 py-4 text-left">
            <button class="text-slate-300 hover:text-blue-500 transition">✏️</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
const { products } = useInventory()
</script>