<!-- Vista dedicada al histórico de eventos eléctricos con filtros humanos, tabla visual y detalle -->
<template>
  <!-- Contenedor vertical de la vista de histórico -->
  <div class="space-y-6">
    <!-- Encabezado de la vista de histórico -->
    <header>
      <h1 class="text-xl font-semibold text-slate-100">
        Histórico de eventos
      </h1>
      <p class="mt-1 text-xs text-slate-400">
        Explora, filtra e inspecciona el detalle completo de cada incidencia registrada
      </p>
    </header>

    <!-- Alerta de error de consulta -->
    <div
      v-if="errorMessage"
      class="rounded-md border border-rose-800/70 bg-rose-950/50 px-4 py-2.5 text-xs text-rose-300"
    >
      {{ errorMessage }}
    </div>

    <!-- Formulario de filtros con selectores visuales de fecha/hora -->
    <EventFiltersForm
      :initial-start-date="startDate"
      :initial-end-date="endDate"
      :initial-event-type="eventTypeFilter"
      :initial-limit="limit"
      :default-days="30"
      :loading="loading"
      @apply-filters="handleApplyFilters"
    />

    <!-- Tabla paginada con badges de tipo y barra de duración relativa -->
    <EventHistoryTable
      :events="visibleEvents"
      :total-count="totalCount"
      :skip="skip"
      :limit="limit"
      :selected-event-id="selectedEventId"
      :loading="loading"
      @select-event="handleSelectEvent"
      @page-change="handlePageChange"
    />

    <!-- Panel de detalle del evento seleccionado -->
    <EventDetailPanel
      :event-id="selectedEventId"
      @close="handleCloseDetail"
    />
  </div>
</template>

<script lang="ts">
import { EventHistoryViewLogic } from "./EventHistoryView.ts";

export default EventHistoryViewLogic;
</script>
