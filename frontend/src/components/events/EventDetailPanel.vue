<!-- Modal de detalle para inspeccionar un registro individual de evento eléctrico -->
<template>
  <!-- Capa modal fija con fondo oscurecido al seleccionar un evento -->
  <div
    v-if="eventId"
    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
    role="dialog"
    aria-modal="true"
    @click="onBackdropClick"
  >
    <!-- Diálogo principal del detalle del evento -->
    <section class="w-full max-w-2xl rounded-xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
      <!-- Encabezado con título y botón para cerrar el modal -->
      <div class="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
        <div>
          <h2 class="text-base font-semibold text-slate-100">
            Detalle del evento
          </h2>
          <p class="mt-0.5 text-xs text-slate-400">
            Información registrada para el evento seleccionado
          </p>
        </div>
        <button
          type="button"
          class="rounded-md border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700"
          @click="$emit('close')"
        >
          Cerrar
        </button>
      </div>

      <!-- Indicador de carga mientras consulta /api/v1/events/detail -->
      <div v-if="loading" class="py-8 text-center text-xs text-slate-400">
        Consultando detalle...
      </div>

      <!-- Mensaje de error si falla la consulta -->
      <div
        v-else-if="errorMessage"
        class="rounded-md border border-rose-800/70 bg-rose-950/50 px-3 py-2 text-xs text-rose-300"
      >
        {{ errorMessage }}
      </div>

      <!-- Campos detallados del evento eléctrico -->
      <dl v-else-if="detail" class="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
        <!-- Identificador UUID -->
        <div class="rounded-lg border border-slate-800/80 bg-slate-950/70 p-3 sm:col-span-2">
          <dt class="text-slate-400">ID de evento</dt>
          <dd class="mt-1 break-all font-mono text-slate-100">{{ detail.id }}</dd>
        </div>

        <!-- Tipo de evento -->
        <div class="rounded-lg border border-slate-800/80 bg-slate-950/70 p-3">
          <dt class="text-slate-400">Tipo</dt>
          <dd class="mt-1 font-mono font-semibold text-amber-300">{{ detail.event_type }}</dd>
        </div>

        <!-- Coordenadas geográficas -->
        <div class="rounded-lg border border-slate-800/80 bg-slate-950/70 p-3">
          <dt class="text-slate-400">Ubicación (Lat, Lon)</dt>
          <dd class="mt-1 font-mono text-slate-200">{{ detail.latitude }}, {{ detail.longitude }}</dd>
        </div>

        <!-- Fecha y hora de inicio -->
        <div class="rounded-lg border border-slate-800/80 bg-slate-950/70 p-3">
          <dt class="text-slate-400">Inicio</dt>
          <dd class="mt-1 font-mono text-slate-200">{{ formatHumanDate(detail.start_timestamp) }}</dd>
        </div>

        <!-- Fecha y hora de finalización -->
        <div class="rounded-lg border border-slate-800/80 bg-slate-950/70 p-3">
          <dt class="text-slate-400">Fin</dt>
          <dd class="mt-1 font-mono text-slate-200">{{ formatHumanDate(detail.end_timestamp) }}</dd>
        </div>
      </dl>
    </section>
  </div>
</template>

<script lang="ts">
import { EventDetailPanelLogic } from "./EventDetailPanel.ts";

export default EventDetailPanelLogic;
</script>
