<!-- Tarjeta compacta de distribución porcentual de eventos eléctricos por tipo -->
<template>
  <!-- Contenedor compacto del gráfico de distribución -->
  <section class="rounded-xl border border-slate-800 bg-slate-900 p-5">
    <!-- Encabezado compacto -->
    <div class="mb-3 flex items-center justify-between">
      <h2 class="text-sm font-semibold text-slate-100">
        Distribución por tipo
      </h2>
      <span v-if="loading" class="text-[11px] text-slate-400">
        Actualizando...
      </span>
    </div>

    <!-- Barras horizontales compactas con porcentaje -->
    <div class="space-y-3">
      <div v-for="item in series" :key="item.eventType" class="space-y-1">
        <div class="flex items-center justify-between text-xs">
          <span class="text-slate-300">{{ item.label }}</span>
          <span class="font-mono text-slate-400">
            {{ item.count }} ({{ item.percentage }}%)
          </span>
        </div>
        <div class="h-2 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            :class="['h-full rounded-full transition-all duration-300', item.barClass]"
            :style="{ width: `${item.percentage}%` }"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { EventChartLogic } from "./EventChart.ts";

export default EventChartLogic;
</script>
