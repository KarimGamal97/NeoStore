<template>
  <div class="flex flex-col h-[calc(100vh-120px)] gap-6">
    <PosProductSearch />

    <div class="flex-1 flex gap-6 overflow-hidden">
      <div class="flex-[2] flex flex-col overflow-hidden">
        <PosCartTable />
      </div>

      <div class="w-80 flex flex-col gap-4">
        <PosCheckoutCard />
        
        <button 
          @click="testAdd"
          class="p-4 bg-slate-200 rounded-xl text-slate-600 font-bold hover:bg-slate-300 transition"
        >
          ➕ إضافة منتج تجريبي (Test)
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
// استدعاء الـ logic من الـ composable
const { addToCart } = usePos()

// دالة تجريبية
const testAdd = () => {
  addToCart({
    id: Date.now(),
    name: 'تيشرت أوفر سايز أسود',
    price: 450
  })
}
</script>