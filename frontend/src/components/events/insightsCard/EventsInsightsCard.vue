<!-- Tarjeta con métricas de duración extrema, día pico y días estables sin eventos -->
<template>
  <!-- Contenedor principal de indicadores destacados del período -->
  <section class="rounded-xl border border-slate-800 bg-slate-900 p-5">
    <!-- Encabezado de la tarjeta de análisis -->
    <header class="mb-4 flex items-center justify-between">
      <h2 class="text-sm font-semibold text-slate-100">
        Indicadores destacados del período
      </h2>
      <span class="font-mono text-xs text-slate-400">
        Ventana: {{ insights.totalRangeDays }} días
      </span>
    </header>

    <!-- Cuadrícula de 4 tarjetas internas con métricas clave y barras visuales -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <!-- Evento más largo registrado -->
      <article class="rounded-lg border border-slate-800/80 bg-slate-950/70 p-4">
        <span class="text-[11px] font-medium uppercase tracking-wider text-rose-400">
          Evento más largo
        </span>
        <p class="mt-2 font-mono text-xl font-semibold text-slate-100">
          {{ loading ? "..." : insights.longestEvent.durationLabel }}
        </p>
        <p class="mt-1 text-xs text-slate-400">
          {{ insights.longestEvent.typeLabel }} · {{ insights.longestEvent.dateLabel }}
        </p>
      </article>

      <!-- Evento más corto registrado -->
      <article class="rounded-lg border border-slate-800/80 bg-slate-950/70 p-4">
        <span class="text-[11px] font-medium uppercase tracking-wider text-sky-400">
          Evento más corto
        </span>
        <p class="mt-2 font-mono text-xl font-semibold text-slate-100">
          {{ loading ? "..." : insights.shortestEvent.durationLabel }}
        </p>
        <p class="mt-1 text-xs text-slate-400">
          {{ insights.shortestEvent.typeLabel }} · {{ insights.shortestEvent.dateLabel }}
        </p>
      </article>

      <!-- Día con mayor número de eventos registrados -->
      <article class="rounded-lg border border-slate-800/80 bg-slate-950/70 p-4">
        <span class="text-[11px] font-medium uppercase tracking-wider text-amber-400">
          Día con más eventos
        </span>
        <p class="mt-2 font-mono text-xl font-semibold text-amber-300">
          {{ loading ? "..." : `${insights.peakDayCount} eventos` }}
        </p>
        <p class="mt-1 text-xs text-slate-400">
          Fecha: {{ insights.peakDayLabel }}
        </p>
      </article>

      <!-- Cantidad de días sin eventos registrados con barra de continuidad -->
      <article class="rounded-lg border border-slate-800/80 bg-slate-950/70 p-4">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-medium uppercase tracking-wider text-emerald-400">
            Días sin eventos
          </span>
          <span class="font-mono text-xs text-emerald-300">
            {{ insights.stableDaysPercent }}%
          </span>
        </div>
        <p class="mt-2 font-mono text-xl font-semibold text-emerald-300">
          {{ loading ? "..." : `${insights.daysWithoutEvents} / ${insights.totalRangeDays}` }}
        </p>
        <!-- Barra visual de proporción de días estables frente al rango total -->
        <div class="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            class="h-full rounded-full bg-emerald-400 transition-all duration-300"
            :style="{ width: `${insights.stableDaysPercent}%` }"
          />
        </div>
      </article>
    </div>
  </section>
</template>

<script lang="ts">
import { EventsInsightsCardLogic } from "./EventsInsightsCard.ts";

export default EventsInsightsCardLogic;
</script>
