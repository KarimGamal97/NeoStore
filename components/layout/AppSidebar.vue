<template>
  <aside class="w-64 bg-slate-950 text-white flex flex-col h-full shadow-2xl z-50">
    <div class="p-8 border-b border-slate-900/50">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20 text-xl">👕</div>
        <span class="font-black tracking-tighter text-xl uppercase">{{ $t('common.appName') }}</span>
      </div>
    </div>

    <nav class="flex-1 p-4 space-y-8 mt-4 overflow-y-auto custom-scrollbar">
      
      <div class="space-y-1">
        <p class="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] px-4 mb-2">العمليات اليومية</p>
        <LayoutSidebarLink to="/">
          <template #icon>🏪</template>
          {{ $t('navigation.pos') }}
        </LayoutSidebarLink>
        <LayoutSidebarLink to="/inventory">
          <template #icon>📦</template>
          {{ $t('navigation.inventory') }}
        </LayoutSidebarLink>
      </div>

      <div class="space-y-1">
        <p class="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] px-4 mb-2">الإدارة والمالية</p>
        <LayoutSidebarLink to="/procurement">
          <template #icon>🚚</template>
          {{ $t('navigation.procurement') }}
        </LayoutSidebarLink>
        <LayoutSidebarLink to="/finance">
          <template #icon>💳</template>
          {{ $t('navigation.finance') }}
        </LayoutSidebarLink>
      </div>

      <div class="space-y-1">
        <p class="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] px-4 mb-2">التحليلات</p>
        <LayoutSidebarLink to="/reports">
          <template #icon>📈</template>
          {{ $t('navigation.reports') }}
        </LayoutSidebarLink>
      </div>

    </nav>

    <div class="p-4 border-t border-slate-900 bg-slate-900/30">
      <div class="flex items-center gap-3 p-2 bg-slate-800/40 rounded-2xl">
        <div class="w-8 h-8 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center font-bold text-xs">AM</div>
        <div class="flex-1 min-w-0">
          <p class="text-[10px] text-slate-500 font-bold truncate">أحمد مصطفى</p>
          <p class="text-[9px] text-blue-500 font-black uppercase">مدير النظام</p>
        </div>
      </div>
    </div>
  </aside>
</template>