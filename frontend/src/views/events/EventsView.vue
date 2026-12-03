<!-- Vista principal 100% gráfica de eventos eléctricos que orquesta filtros, métricas y gráficas -->
<template>
  <!-- Contenedor vertical del tablero analítico de suministro eléctrico -->
  <div class="space-y-6">
    <!-- Encabezado del panel analítico -->
    <header>
      <h1 class="text-xl font-semibold text-slate-100">
        Panel de eventos eléctricos
      </h1>
      <p class="mt-1 text-xs text-slate-400">
        Monitoreo gráfico de cortes, caídas de tensión, fluctuaciones y estabilidad diaria
      </p>
    </header>

    <!-- Mensaje de error si falla la carga de datos -->
    <div
      v-if="errorMessage"
      class="rounded-md border border-rose-800/70 bg-rose-950/50 px-4 py-2.5 text-xs text-rose-300"
    >
      {{ errorMessage }}
    </div>

    <!-- Componente reutilizable de filtros con ventana por defecto de 30 días -->
    <EventFiltersForm
      :initial-start-date="startDate"
      :initial-end-date="endDate"
      :initial-event-type="eventTypeFilter"
      :default-days="30"
      :show-limit-control="false"
      :loading="loading"
      @apply-filters="handleApplyFilters"
    />

    <!-- Tarjetas de resumen por tipo de incidencia -->
    <StatsSummary :events="filteredEvents" :loading="loading" />

    <!-- Tarjeta de indicadores extremos (más largo, más corto, día pico y días sin eventos) -->
    <EventsInsightsCard
      :events="filteredEvents"
      :start-date="startDate"
      :end-date="endDate"
      :loading="loading"
    />

    <!-- Gráfica temporal principal (2/3) + distribución compacta por tipo (1/3) -->
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <!-- Gráfica temporal diaria de eventos y horas sin servicio -->
      <div class="lg:col-span-2">
        <EventsTimelineChart
          :events="filteredEvents"
          :start-date="startDate"
          :end-date="endDate"
          :loading="loading"
        />
      </div>

      <!-- Distribución porcentual compacta por tipo de evento -->
      <div>
        <EventChart :events="filteredEvents" :loading="loading" />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { EventsViewLogic } from "./EventsView.ts";

export default EventsViewLogic;
</script>
