<template>
  <div class="flex-1 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
    <table class="w-full text-right">
      <thead class="bg-slate-50 text-slate-500 text-xs uppercase font-bold">
        <tr>
          <th class="px-6 py-4">{{ $t('pos.productName') }}</th>
          <th class="px-6 py-4 text-center">{{ $t('pos.quantity') }}</th>
          <th class="px-6 py-4">{{ $t('pos.price') }}</th>
          <th class="px-6 py-4"></th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100">
        <tr v-for="item in cart" :key="item.id" class="hover:bg-slate-50/50">
          <td class="px-6 py-4 font-medium text-slate-700">{{ item.name }}</td>
          <td class="px-6 py-4 text-center">{{ item.quantity }}</td>
          <td class="px-6 py-4 text-blue-600 font-bold">{{ item.price }} ج.م</td>
          <td class="px-6 py-4 text-left">
            <button @click="removeFromCart(item.id)" class="text-red-400 hover:text-red-600">🗑️</button>
          </td>
        </tr>
      </tbody>
    </table>
    
    <div v-if="cart.length === 0" class="flex-1 flex flex-col items-center justify-center p-12 text-slate-400">
      <span class="text-5xl mb-4">🛒</span>
      <p>{{ $t('pos.emptyCart') }}</p>
    </div>
  </div>
</template>

<script setup>
const { cart, removeFromCart } = usePos()
</script>