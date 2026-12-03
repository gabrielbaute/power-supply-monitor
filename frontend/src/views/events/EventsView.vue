<!-- Vista principal de eventos eléctricos que renderiza los componentes de métricas, filtros, tabla y detalle -->
<template>
  <!-- Contenedor vertical de la vista de eventos eléctricos -->
  <div class="space-y-6">
    <!-- Encabezado de la sección de eventos eléctricos -->
    <header>
      <h1 class="text-xl font-semibold text-slate-100">
        Eventos eléctricos
      </h1>
      <p class="mt-1 text-xs text-slate-400">
        Consulta el histórico de cortes, caídas de tensión y fluctuaciones registradas
      </p>
    </header>

    <!-- Mensaje de error general si falla la consulta al servicio -->
    <div
      v-if="errorMessage"
      class="rounded-md border border-rose-800/70 bg-rose-950/50 px-4 py-2.5 text-xs text-rose-300"
    >
      {{ errorMessage }}
    </div>

    <!-- Tarjetas de resumen estadístico -->
    <StatsSummary :stats="summaryStats" :loading="loading" />

    <!-- Gráfico de distribución por tipo de evento -->
    <EventChart :series="chartSeries" :loading="loading" />

    <!-- Formulario de filtros de rango temporal y tipo de falla -->
    <EventFiltersForm
      :initial-start-date="startDate"
      :initial-end-date="endDate"
      :initial-event-type="eventTypeFilter"
      :initial-limit="limit"
      :loading="loading"
      @apply-filters="handleApplyFilters"
    />

    <!-- Tabla paginada del histórico de eventos -->
    <EventHistoryTable
      :events="filteredEvents"
      :total-count="totalCount"
      :skip="skip"
      :limit="limit"
      :selected-event-id="selectedEventId"
      :loading="loading"
      @select-event="handleSelectEvent"
      @page-change="handlePageChange"
    />

    <!-- Panel con los detalles completos del evento seleccionado -->
    <EventDetailPanel
      :event-id="selectedEventId"
      @close="handleCloseDetail"
    />
  </div>
</template>

<script lang="ts">
import { EventsViewLogic } from "./EventsView.ts";

export default EventsViewLogic;
</script>
