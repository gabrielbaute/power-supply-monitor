<!-- Tarjetas de resumen con métricas agregadas de eventos eléctricos -->
<template>
  <!-- Cuadrícula de indicadores principales de fallas eléctricas -->
  <section class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <!-- Tarjeta de total general de eventos registrados -->
    <article class="rounded-xl border border-slate-800 bg-slate-900 p-4">
      <h2 class="text-xs font-medium uppercase tracking-wider text-slate-400">
        Total de eventos
      </h2>
      <p class="mt-2 font-mono text-2xl font-semibold text-slate-100">
        {{ loading ? "..." : computedStats.totalEvents }}
      </p>
    </article>

    <!-- Tarjeta de cortes de energía eléctrica -->
    <article class="rounded-xl border border-slate-800 bg-slate-900 p-4">
      <h2 class="text-xs font-medium uppercase tracking-wider text-rose-400">
        Cortes
      </h2>
      <p class="mt-2 font-mono text-2xl font-semibold text-rose-300">
        {{ loading ? "..." : computedStats.cutsCount }}
      </p>
    </article>

    <!-- Tarjeta de caídas de tensión en la red -->
    <article class="rounded-xl border border-slate-800 bg-slate-900 p-4">
      <h2 class="text-xs font-medium uppercase tracking-wider text-amber-400">
        Caídas de tensión
      </h2>
      <p class="mt-2 font-mono text-2xl font-semibold text-amber-300">
        {{ loading ? "..." : computedStats.voltageDropsCount }}
      </p>
    </article>

    <!-- Tarjeta de fluctuaciones o picos en la red -->
    <article class="rounded-xl border border-slate-800 bg-slate-900 p-4">
      <h2 class="text-xs font-medium uppercase tracking-wider text-sky-400">
        Fluctuaciones
      </h2>
      <p class="mt-2 font-mono text-2xl font-semibold text-sky-300">
        {{ loading ? "..." : computedStats.fluctuationsCount }}
      </p>
    </article>
  </section>
</template>

<script lang="ts">
import { StatsSummaryLogic } from "./StatsSummary.ts";

export default StatsSummaryLogic;
</script>
