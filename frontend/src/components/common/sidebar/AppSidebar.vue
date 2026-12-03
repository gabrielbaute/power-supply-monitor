<!-- Barra lateral de navegación conectada al enrutador de Power Supply Monitor -->
<template>
  <!-- Panel lateral replegable con enlaces a las secciones principales -->
  <aside
    v-if="open"
    class="w-60 shrink-0 border-r border-slate-800 bg-slate-900/90 p-4"
  >
    <!-- Título del menú lateral -->
    <div class="mb-4 px-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
      Navegación
    </div>
    <!-- Lista de opciones de navegación disponibles -->
    <nav class="flex flex-col gap-1">
      <!-- Botón de navegación por cada módulo -->
      <button
        v-for="item in items"
        :key="item.id"
        type="button"
        :class="[
          'flex w-full items-center rounded-md px-3 py-2 text-left text-sm font-medium transition-colors',
          item.id === resolvedActiveId
            ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
            : 'text-slate-300 hover:bg-slate-800 hover:text-slate-100',
        ]"
        @click="onSelect(item)"
      >
        {{ item.label }}
      </button>
    </nav>
  </aside>
</template>

<script lang="ts">
import { AppSidebarLogic } from "./AppSidebar.ts";

export default AppSidebarLogic;
</script>
