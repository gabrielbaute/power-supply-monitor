<!-- Tabla del histórico de eventos eléctricos con duración relativa y porcentaje del día de 24h -->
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
            <th class="py-2.5 pr-4 font-medium">Duración y % del día</th>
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
            <!-- Badge semántico con indicador de color según tipo de evento -->
            <td class="py-3 pr-4">
              <span
                :class="[
                  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium',
                  getEventStyle(item.event_type).badgeClass,
                ]"
              >
                <span
                  :class="[
                    'h-1.5 w-1.5 rounded-full',
                    getEventStyle(item.event_type).dotClass,
                  ]"
                />
                {{ getEventStyle(item.event_type).label }}
              </span>
            </td>

            <!-- Fecha y hora de inicio formateada -->
            <td class="py-3 pr-4 font-mono text-slate-200">
              {{ formatHumanDate(item.start_timestamp) }}
            </td>

            <!-- Fecha y hora de fin o estado activo -->
            <td class="py-3 pr-4 font-mono text-slate-400">
              <span
                v-if="!item.end_timestamp"
                class="inline-flex items-center gap-1.5 text-amber-300"
              >
                <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
                En curso
              </span>
              <span v-else>{{ formatHumanDate(item.end_timestamp) }}</span>
            </td>

            <!-- Doble barra: duración relativa al máximo y participación sobre 24h del día -->
            <td class="py-3 pr-4">
              <div class="w-44 space-y-1.5">
                <!-- Barra 1: duración del evento escalada frente al mayor de la página -->
                <div class="space-y-0.5">
                  <div class="flex items-center justify-between font-mono text-[11px] text-slate-300">
                    <span>{{ formatDuration(item) }}</span>
                    <span class="text-[10px] text-slate-500">relativa</span>
                  </div>
                  <div class="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      :class="[
                        'h-full rounded-full transition-all duration-300',
                        getEventStyle(item.event_type).barClass,
                      ]"
                      :style="{ width: durationBarWidth(item) }"
                    />
                  </div>
                </div>

                <!-- Barra 2: porcentaje de horas del día (24h) que abarcó el evento -->
                <div class="space-y-0.5">
                  <div class="flex items-center justify-between font-mono text-[10px] text-slate-400">
                    <span>{{ formatDayShareLabel(item) }}</span>
                    <span>24h</span>
                  </div>
                  <div class="h-1 w-full overflow-hidden rounded-full bg-slate-800/80">
                    <div
                      class="h-full rounded-full bg-slate-400 transition-all duration-300"
                      :style="{ width: dayShareBarWidth(item) }"
                    />
                  </div>
                </div>
              </div>
            </td>

            <!-- Latitud y longitud resumida del reporte -->
            <td class="py-3 pr-4 font-mono text-slate-400">
              {{ item.latitude.toFixed(4) }}, {{ item.longitude.toFixed(4) }}
            </td>

            <!-- Acción para abrir el modal de detalle del evento -->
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
