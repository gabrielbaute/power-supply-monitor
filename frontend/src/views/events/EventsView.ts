/** Vista contenedora de eventos eléctricos que ensambla resumen, gráfico, filtros, tabla y detalle. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import {
  EventTypeValues,
  type ElectricEventListResponse,
  type ElectricEventResponse,
  type EventType,
} from "../../api/schemas.ts";
import type { EventChartSeriesItem } from "../../components/events/eventChart/EventChart.ts";
import EventChart from "../../components/events/eventChart/EventChart.vue";
import EventDetailPanel from "../../components/events/EventDetailPanel.vue";
import type { EventFilterValues } from "../../components/events/EventFiltersForm.ts";
import EventFiltersForm from "../../components/events/EventFiltersForm.vue";
import EventHistoryTable from "../../components/events/EventHistoryTable.vue";
import type { StatsSummaryData } from "../../components/events/statsSummary/StatsSummary.ts";
import StatsSummary from "../../components/events/statsSummary/StatsSummary.vue";
import { electricEventsService } from "../../services/electric_events.service.ts";

/** Estado interno de la vista de eventos eléctricos. */
interface EventsViewState {
  startDate: string;
  endDate: string;
  eventTypeFilter: EventType | "";
  skip: number;
  limit: number;
  totalCount: number;
  rawEvents: ElectricEventResponse[];
  selectedEventId: string;
  loading: boolean;
  errorMessage: string;
}

/** Construye una marca ISO local con offset para inicializar el rango por defecto.
 *
 * Args:
 *     offsetDays (number): Desplazamiento en días respecto a la fecha actual.
 *
 * Returns:
 *     string: Cadena ISO con zona horaria local.
 */
function buildIsoDateWithOffset(offsetDays: number): string {
  const now = new Date();
  now.setDate(now.getDate() + offsetDays);
  const offsetMinutes: number = -now.getTimezoneOffset();
  const sign: string = offsetMinutes >= 0 ? "+" : "-";
  const absMinutes: number = Math.abs(offsetMinutes);
  const hours: string = String(Math.floor(absMinutes / 60)).padStart(2, "0");
  const minutes: string = String(absMinutes % 60).padStart(2, "0");

  const year: number = now.getFullYear();
  const month: string = String(now.getMonth() + 1).padStart(2, "0");
  const day: string = String(now.getDate()).padStart(2, "0");
  const hh: string = String(now.getHours()).padStart(2, "0");
  const mm: string = String(now.getMinutes()).padStart(2, "0");
  const ss: string = String(now.getSeconds()).padStart(2, "0");

  return `${year}-${month}-${day}T${hh}:${mm}:${ss}${sign}${hours}:${minutes}`;
}

/** Define la lógica y orquestación de datos en `EventsView`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración de la vista `EventsView`.
 */
export const EventsViewLogic = defineComponent({
  name: "EventsView",
  components: {
    StatsSummary,
    EventChart,
    EventFiltersForm,
    EventHistoryTable,
    EventDetailPanel,
  },
  data(): EventsViewState {
    return {
      startDate: buildIsoDateWithOffset(-7),
      endDate: buildIsoDateWithOffset(0),
      eventTypeFilter: "",
      skip: 0,
      limit: 50,
      totalCount: 0,
      rawEvents: [],
      selectedEventId: "",
      loading: false,
      errorMessage: "",
    };
  },
  computed: {
    /** Filtra localmente los eventos cargados según el tipo seleccionado.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     ElectricEventResponse[]: Lista filtrada de eventos eléctricos.
     */
    filteredEvents(): ElectricEventResponse[] {
      if (!this.eventTypeFilter) {
        return this.rawEvents;
      }
      return this.rawEvents.filter((item) => item.event_type === this.eventTypeFilter);
    },

    /** Calcula las métricas agregadas para `StatsSummary`.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     StatsSummaryData: Totales por tipo de falla eléctrica.
     */
    summaryStats(): StatsSummaryData {
      let cutsCount = 0;
      let voltageDropsCount = 0;
      let fluctuationsCount = 0;

      for (const item of this.rawEvents) {
        if (item.event_type === EventTypeValues.CORTE) {
          cutsCount += 1;
        } else if (item.event_type === EventTypeValues.CAIDA_TENSION) {
          voltageDropsCount += 1;
        } else if (item.event_type === EventTypeValues.FLUCTUACION) {
          fluctuationsCount += 1;
        }
      }

      return {
        totalEvents: this.totalCount || this.rawEvents.length,
        cutsCount,
        voltageDropsCount,
        fluctuationsCount,
      };
    },

    /** Construye la serie por tipo de evento para `EventChart`.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     EventChartSeriesItem[]: Elementos de distribución por tipo de evento.
     */
    chartSeries(): EventChartSeriesItem[] {
      const stats: StatsSummaryData = this.summaryStats;
      return [
        { eventType: EventTypeValues.CORTE, label: "Cortes", count: stats.cutsCount },
        {
          eventType: EventTypeValues.CAIDA_TENSION,
          label: "Caídas de tensión",
          count: stats.voltageDropsCount,
        },
        {
          eventType: EventTypeValues.FLUCTUACION,
          label: "Fluctuaciones",
          count: stats.fluctuationsCount,
        },
      ];
    },
  },
  mounted(): void {
    void this.loadHistory();
  },
  methods: {
    /** Solicita el histórico de eventos eléctricos al backend.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     Promise<void>: Actualiza `rawEvents`, `totalCount` o `errorMessage`.
     */
    async loadHistory(): Promise<void> {
      this.loading = true;
      this.errorMessage = "";

      try {
        const res: ElectricEventListResponse = await electricEventsService.getEventHistory({
          startDate: this.startDate,
          endDate: this.endDate,
          skip: this.skip,
          limit: this.limit,
        });
        this.rawEvents = res.events ?? [];
        this.totalCount = res.count ?? this.rawEvents.length;
      } catch (error: unknown) {
        this.errorMessage =
          error instanceof Error ? error.message : "No se pudo cargar el histórico de eventos.";
      } finally {
        this.loading = false;
      }
    },

    /** Aplica los filtros emitidos por `EventFiltersForm` y reinicia la paginación.
     *
     * Args:
     *     filters (EventFilterValues): Valores de rango, tipo y límite.
     *
     * Returns:
     *     Promise<void>: Recarga el histórico con los nuevos filtros.
     */
    async handleApplyFilters(filters: EventFilterValues): Promise<void> {
      this.startDate = filters.startDate;
      this.endDate = filters.endDate;
      this.eventTypeFilter = filters.eventType;
      this.limit = filters.limit;
      this.skip = 0;
      await this.loadHistory();
    },

    /** Cambia el desplazamiento `skip` de paginación y consulta la página solicitada.
     *
     * Args:
     *     nextSkip (number): Nuevo valor de `skip`.
     *
     * Returns:
     *     Promise<void>: Recarga el histórico en la página indicada.
     */
    async handlePageChange(nextSkip: number): Promise<void> {
      this.skip = nextSkip;
      await this.loadHistory();
    },

    /** Selecciona un evento para mostrar su panel de detalle.
     *
     * Args:
     *     eventId (string): Identificador UUID del evento seleccionado.
     *
     * Returns:
     *     void: Asigna `selectedEventId`.
     */
    handleSelectEvent(eventId: string): void {
      this.selectedEventId = eventId;
    },

    /** Limpia la selección actual y cierra el panel de detalle.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     void: Restablece `selectedEventId` a cadena vacía.
     */
    handleCloseDetail(): void {
      this.selectedEventId = "";
    },
  },
});
