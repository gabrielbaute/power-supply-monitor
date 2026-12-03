<!-- Tabla del histórico de eventos eléctricos con paginación y selección de detalle -->
<template>
  <!-- Contenedor principal de la tabla de histórico -->
  <section class="rounded-xl border border-slate-800 bg-slate-900 p-5">
    <!-- Encabezado con contador de registros y página actual -->
    <div class="mb-4 flex items-center justify-between">
      <h2 class="text-sm font-semibold text-slate-100">
        Histórico de eventos
      </h2>
      <span class="font-mono text-xs text-slate-400">
        Total: {{ totalCount }} · Pág. {{ currentPage }}
      </span>
    </div>

    <!-- Estado de carga inicial o consulta -->
    <div v-if="loading" class="py-8 text-center text-xs text-slate-400">
      Cargando registros de eventos...
    </div>

    <!-- Mensaje cuando no hay eventos en el rango o filtro -->
    <div
      v-else-if="events.length === 0"
      class="py-8 text-center text-xs text-slate-400"
    >
      No se encontraron eventos eléctricos para los criterios seleccionados.
    </div>

    <!-- Tabla responsiva de eventos eléctricos -->
    <div v-else class="overflow-x-auto">
      <table class="w-full border-collapse text-left text-xs">
        <!-- Cabecera de columnas -->
        <thead>
          <tr class="border-b border-slate-800 text-slate-400">
            <th class="py-2.5 pr-4 font-medium">Tipo</th>
            <th class="py-2.5 pr-4 font-medium">Inicio</th>
            <th class="py-2.5 pr-4 font-medium">Fin</th>
            <th class="py-2.5 pr-4 font-medium">Coordenadas</th>
            <th class="py-2.5 text-right font-medium">Detalle</th>
          </tr>
        </thead>
        <!-- Filas correspondientes a cada evento eléctrico -->
        <tbody class="divide-y divide-slate-800/70">
          <tr
            v-for="item in events"
            :key="item.id"
            :class="[
              'transition-colors',
              item.id === selectedEventId ? 'bg-amber-500/10' : 'hover:bg-slate-800/40',
            ]"
          >
            <!-- Tipo de falla eléctrica -->
            <td class="py-3 pr-4 font-mono font-medium text-amber-300">
              {{ item.event_type }}
            </td>
            <!-- Marca temporal de inicio -->
            <td class="py-3 pr-4 font-mono text-slate-200">
              {{ item.start_timestamp }}
            </td>
            <!-- Marca temporal de finalización o indicador de evento en curso -->
            <td class="py-3 pr-4 font-mono text-slate-400">
              {{ item.end_timestamp ?? "En curso" }}
            </td>
            <!-- Latitud y longitud del reporte -->
            <td class="py-3 pr-4 font-mono text-slate-300">
              {{ item.latitude }}, {{ item.longitude }}
            </td>
            <!-- Acción para consultar y mostrar el detalle del evento -->
            <td class="py-3 text-right">
              <button
                type="button"
                class="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700"
                @click="onSelectEvent(item.id)"
              >
                Ver
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Controles de paginación inferior -->
    <footer class="mt-4 flex items-center justify-between border-t border-slate-800 pt-3 text-xs">
      <button
        type="button"
        :disabled="!canGoPrev || loading"
        class="rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 font-medium text-slate-200 hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
        @click="onChangePage(skip - limit)"
      >
        Anterior
      </button>
      <span class="font-mono text-slate-400">
        Mostrando {{ events.length }} de {{ totalCount }}
      </span>
      <button
        type="button"
        :disabled="!canGoNext || loading"
        class="rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 font-medium text-slate-200 hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
        @click="onChangePage(skip + limit)"
      >
        Siguiente
      </button>
    </footer>
  </section>
</template>

<script lang="ts">
import { EventHistoryTableLogic } from "./EventHistoryTable.ts";

export default EventHistoryTableLogic;
</script>
