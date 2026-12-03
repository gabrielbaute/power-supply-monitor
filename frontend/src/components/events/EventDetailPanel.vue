<!-- Panel de detalle para inspeccionar un registro individual de evento eléctrico -->
<template>
  <!-- Tarjeta lateral o inferior con los campos del evento consultado -->
  <section
    v-if="eventId"
    class="rounded-xl border border-slate-800 bg-slate-900 p-5"
  >
    <!-- Encabezado con título y botón para cerrar el panel -->
    <div class="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
      <h2 class="text-sm font-semibold text-slate-100">
        Detalle del evento
      </h2>
      <button
        type="button"
        class="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-700"
        @click="$emit('close')"
      >
        Cerrar
      </button>
    </div>

    <!-- Indicador de carga mientras consulta /api/v1/events/detail -->
    <div v-if="loading" class="py-6 text-center text-xs text-slate-400">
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
    <dl v-else-if="detail" class="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-3">
      <!-- Identificador UUID -->
      <div class="rounded-lg border border-slate-800/80 bg-slate-950/70 p-3">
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
        <dd class="mt-1 font-mono text-slate-200">{{ detail.start_timestamp }}</dd>
      </div>

      <!-- Fecha y hora de finalización -->
      <div class="rounded-lg border border-slate-800/80 bg-slate-950/70 p-3">
        <dt class="text-slate-400">Fin</dt>
        <dd class="mt-1 font-mono text-slate-200">{{ detail.end_timestamp ?? "En curso" }}</dd>
      </div>
    </dl>
  </section>
</template>

<script lang="ts">
import { EventDetailPanelLogic } from "./EventDetailPanel.ts";

export default EventDetailPanelLogic;
</script>
