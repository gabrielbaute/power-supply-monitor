/** Vista principal del panel gráfico de eventos eléctricos (solo orquesta componentes). */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import type {
  ElectricEventListResponse,
  ElectricEventResponse,
  EventType,
} from "../../api/schemas.ts";
import EventChart from "../../components/events/eventChart/EventChart.vue";
import type { EventFilterValues } from "../../components/events/EventFiltersForm.ts";
import EventFiltersForm from "../../components/events/EventFiltersForm.vue";
import EventsInsightsCard from "../../components/events/insightsCard/EventsInsightsCard.vue";
import StatsSummary from "../../components/events/statsSummary/StatsSummary.vue";
import EventsTimelineChart from "../../components/events/timelineChart/EventsTimelineChart.vue";
import { electricEventsService } from "../../services/electric_events.service.ts";

/** Estado mínimo de coordinación de datos en `EventsView`. */
interface EventsViewState {
  startDate: string;
  endDate: string;
  eventTypeFilter: EventType | "";
  rawEvents: ElectricEventResponse[];
  loading: boolean;
  errorMessage: string;
}

/** Construye una marca ISO local con offset para inicializar la ventana de 30 días.
 *
 * Args:
 *     offsetDays (number): Desplazamiento en días respecto al instante actual.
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

/** Define la vista `EventsView` delegando todo cálculo y visualización a sus componentes.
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
    EventFiltersForm,
    StatsSummary,
    EventsInsightsCard,
    EventsTimelineChart,
    EventChart,
  },
  data(): EventsViewState {
    return {
      startDate: buildIsoDateWithOffset(-30),
      endDate: buildIsoDateWithOffset(0),
      eventTypeFilter: "",
      rawEvents: [],
      loading: false,
      errorMessage: "",
    };
  },
  computed: {
    /** Aplica el filtro de tipo seleccionado sobre los eventos obtenidos.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     ElectricEventResponse[]: Eventos filtrados listos para pasar a los componentes.
     */
    filteredEvents(): ElectricEventResponse[] {
      if (!this.eventTypeFilter) {
        return this.rawEvents;
      }
      return this.rawEvents.filter((item) => item.event_type === this.eventTypeFilter);
    },
  },
  mounted(): void {
    void this.loadDashboardData();
  },
  methods: {
    /** Consulta los eventos del rango temporal configurado desde `electricEventsService`.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     Promise<void>: Actualiza `rawEvents` o `errorMessage`.
     */
    async loadDashboardData(): Promise<void> {
      this.loading = true;
      this.errorMessage = "";

      try {
        const res: ElectricEventListResponse = await electricEventsService.getEventHistory({
          startDate: this.startDate,
          endDate: this.endDate,
          skip: 0,
          limit: 500,
        });
        this.rawEvents = res.events ?? [];
      } catch (error: unknown) {
        this.errorMessage =
          error instanceof Error ? error.message : "No se pudieron cargar las métricas de eventos.";
      } finally {
        this.loading = false;
      }
    },

    /** Recibe los parámetros emitidos por `EventFiltersForm` y actualiza el tablero.
     *
     * Args:
     *     filters (EventFilterValues): Rango temporal y tipo de evento seleccionados.
     *
     * Returns:
     *     Promise<void>: Recarga los datos del período seleccionado.
     */
    async handleApplyFilters(filters: EventFilterValues): Promise<void> {
      this.startDate = filters.startDate;
      this.endDate = filters.endDate;
      this.eventTypeFilter = filters.eventType;
      await this.loadDashboardData();
    },
  },
});
