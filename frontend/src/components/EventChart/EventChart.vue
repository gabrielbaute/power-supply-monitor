<!-- Visualización comparativa de eventos eléctricos por tipo -->
<template>
  <!-- Contenedor principal del gráfico de eventos -->
  <section class="rounded-lg border border-slate-800 bg-slate-900 p-5">
    <!-- Encabezado de la sección gráfica -->
    <div class="mb-4 flex items-center justify-between">
      <h2 class="text-sm font-semibold text-slate-100">
        Distribución por tipo de evento
      </h2>
      <span v-if="loading" class="text-xs text-slate-400">
        Actualizando...
      </span>
    </div>

    <!-- Estado vacío cuando no hay registros en la serie -->
    <div
      v-if="!loading && series.length === 0"
      class="py-8 text-center text-sm text-slate-400"
    >
      Sin datos de eventos para mostrar.
    </div>

    <!-- Barras horizontales de distribución por tipo de falla -->
    <div v-else class="space-y-4">
      <!-- Fila individual por cada tipo de evento -->
      <div v-for="item in series" :key="item.eventType" class="space-y-1.5">
        <!-- Etiqueta y contador numérico del tipo de evento -->
        <div class="flex items-center justify-between text-xs">
          <span class="font-medium text-slate-200">{{ item.label }}</span>
          <span class="font-mono text-slate-400">{{ item.count }}</span>
        </div>
        <!-- Pista de fondo y barra proporcional -->
        <div class="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            class="h-full rounded-full bg-amber-400 transition-all duration-300"
            :style="{ width: barWidthPercent(item.count) }"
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
