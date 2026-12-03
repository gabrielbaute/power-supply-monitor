<!-- Gráfica temporal diaria de eventos eléctricos (barras apiladas por tipo + curva de horas sin servicio) -->
<template>
  <!-- Contenedor principal de la serie temporal -->
  <section class="rounded-xl border border-slate-800 bg-slate-900 p-5">
    <!-- Encabezado con título, leyenda de series y resumen al pasar el cursor -->
    <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 class="text-sm font-semibold text-slate-100">
          Evolución temporal de incidencias eléctricas
        </h2>
        <p class="mt-0.5 text-xs text-slate-400">
          Frecuencia diaria por tipo de evento y horas acumuladas de afectación
        </p>
      </div>

      <!-- Leyenda visual de tipos de serie -->
      <div class="flex flex-wrap items-center gap-3 text-[11px] text-slate-300">
        <span class="inline-flex items-center gap-1.5">
          <span class="h-2.5 w-2.5 rounded-xs bg-rose-400" />
          Cortes
        </span>
        <span class="inline-flex items-center gap-1.5">
          <span class="h-2.5 w-2.5 rounded-xs bg-amber-400" />
          Caídas
        </span>
        <span class="inline-flex items-center gap-1.5">
          <span class="h-2.5 w-2.5 rounded-xs bg-sky-400" />
          Fluctuaciones
        </span>
        <span class="inline-flex items-center gap-1.5">
          <span class="h-0.5 w-3 bg-emerald-400" />
          Horas acumuladas
        </span>
      </div>
    </div>

    <!-- Banda de lectura puntual al pasar el ratón sobre cualquier día -->
    <div class="mb-3 flex min-h-7 items-center justify-between rounded-lg border border-slate-800/80 bg-slate-950/70 px-3 py-1.5 text-xs">
      <template v-if="activeBucket">
        <span class="font-mono font-medium text-slate-200">
          Día {{ activeBucket.dayKey }}
        </span>
        <span class="font-mono text-slate-300">
          Total: <strong class="text-slate-100">{{ activeBucket.totalCount }}</strong>
          · Cortes: <strong class="text-rose-300">{{ activeBucket.cutsCount }}</strong>
          · Caídas: <strong class="text-amber-300">{{ activeBucket.voltageDropsCount }}</strong>
          · Fluct.: <strong class="text-sky-300">{{ activeBucket.fluctuationsCount }}</strong>
          · Duración: <strong class="text-emerald-300">{{ activeBucket.affectedHours }}h</strong>
        </span>
      </template>
      <template v-else>
        <span class="text-slate-400">
          Pasa el cursor sobre una barra diaria para inspeccionar el detalle del día
        </span>
        <span class="font-mono text-slate-400">
          Pico diario: {{ maxDailyEvents }} ev. · {{ maxDailyHours }}h
        </span>
      </template>
    </div>

    <!-- Estado de carga -->
    <div v-if="loading" class="py-12 text-center text-xs text-slate-400">
      Generando serie temporal...
    </div>

    <!-- Lienzo SVG responsivo con cuadrícula, barras apiladas y línea de duración -->
    <div v-else class="w-full overflow-x-auto">
      <svg
        viewBox="0 0 820 215"
        class="h-60 w-full min-w-[600px] select-none"
        role="img"
        aria-label="Gráfica temporal de eventos eléctricos"
      >
        <!-- Líneas horizontales guía de referencia -->
        <line x1="36" y1="16" x2="796" y2="16" stroke="#1e293b" stroke-dasharray="3 3" />
        <line x1="36" y1="96" x2="796" y2="96" stroke="#1e293b" stroke-dasharray="3 3" />
        <line x1="36" y1="176" x2="796" y2="176" stroke="#334155" />

        <!-- Etiquetas de escala del eje Y izquierdo (cantidad de eventos) -->
        <text x="28" y="20" text-anchor="end" fill="#94a3b8" font-size="10" font-family="monospace">
          {{ maxDailyEvents }}
        </text>
        <text x="28" y="100" text-anchor="end" fill="#94a3b8" font-size="10" font-family="monospace">
          {{ Math.ceil(maxDailyEvents / 2) }}
        </text>
        <text x="28" y="179" text-anchor="end" fill="#94a3b8" font-size="10" font-family="monospace">
          0
        </text>

        <!-- Barras diarias apiladas por tipo de evento -->
        <g
          v-for="(bucket, idx) in dailyBuckets"
          :key="bucket.dayKey"
          class="cursor-pointer"
          @mouseenter="hoveredIndex = idx"
          @mouseleave="hoveredIndex = -1"
        >
          <!-- Área invisible de captura para facilitar hover incluso en días con 0 eventos -->
          <rect
            :x="barX(idx)"
            y="16"
            :width="barWidth()"
            height="160"
            :fill="hoveredIndex === idx ? 'rgba(148, 163, 184, 0.08)' : 'transparent'"
          />

          <!-- Segmento de cortes (base) -->
          <rect
            v-if="bucket.cutsCount > 0"
            :x="barX(idx)"
            :y="176 - barHeight(bucket.cutsCount)"
            :width="barWidth()"
            :height="barHeight(bucket.cutsCount)"
            fill="#fb7185"
            rx="1.5"
          />

          <!-- Segmento de caídas de tensión (apilado sobre cortes) -->
          <rect
            v-if="bucket.voltageDropsCount > 0"
            :x="barX(idx)"
            :y="176 - barHeight(bucket.cutsCount + bucket.voltageDropsCount)"
            :width="barWidth()"
            :height="barHeight(bucket.voltageDropsCount)"
            fill="#fbbf24"
            rx="1.5"
          />

          <!-- Segmento de fluctuaciones (apilado arriba) -->
          <rect
            v-if="bucket.fluctuationsCount > 0"
            :x="barX(idx)"
            :y="176 - barHeight(bucket.totalCount)"
            :width="barWidth()"
            :height="barHeight(bucket.fluctuationsCount)"
            fill="#38bdf8"
            rx="1.5"
          />

          <!-- Etiqueta periódica del eje X con fecha corta -->
          <text
            v-if="shouldShowXLabel(idx)"
            :x="barX(idx) + barWidth() / 2"
            y="196"
            text-anchor="middle"
            fill="#94a3b8"
            font-size="10"
            font-family="monospace"
          >
            {{ bucket.shortDate }}
          </text>
        </g>

        <!-- Polilínea de horas acumuladas sin servicio por día -->
        <polyline
          v-if="hoursPolylinePoints"
          :points="hoursPolylinePoints"
          fill="none"
          stroke="#34d399"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </div>
  </section>
</template>

<script lang="ts">
import { EventsTimelineChartLogic } from "./EventsTimelineChart.ts";

export default EventsTimelineChartLogic;
</script>
