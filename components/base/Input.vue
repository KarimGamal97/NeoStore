<template>
  <div class="flex flex-col gap-2 w-full">
    <label v-if="label" class="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-1">
      {{ label }}
    </label>
    <div class="relative flex items-center">
      <input
        v-bind="$attrs"
        :value="modelValue"
        @input="$emit('update:modelValue', $event.target.value)"
        class="w-full p-3 bg-slate-50 border border-transparent rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all duration-200 text-slate-700 font-medium placeholder:text-slate-300"
      />
    </div>
  </div>
</template>

<script setup>
defineProps(['modelValue', 'label'])
defineEmits(['update:modelValue'])
</script>