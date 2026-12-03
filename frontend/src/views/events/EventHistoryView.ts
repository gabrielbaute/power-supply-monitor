/** Vista de histórico de eventos eléctricos que orquesta filtros, tabla paginada y panel de detalle. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import type {
  ElectricEventListResponse,
  ElectricEventResponse,
  EventType,
} from "../../api/schemas.ts";
import EventDetailPanel from "../../components/events/EventDetailPanel.vue";
import type { EventFilterValues } from "../../components/events/EventFiltersForm.ts";
import EventFiltersForm from "../../components/events/EventFiltersForm.vue";
import EventHistoryTable from "../../components/events/EventHistoryTable.vue";
import { electricEventsService } from "../../services/electric_events.service.ts";

/** Estado interno mínimo de coordinación de la vista de histórico. */
interface EventHistoryViewState {
  startDate: string;
  endDate: string;
  eventTypeFilter: EventType | "";
  skip: number;
  limit: number;
  totalCount: number;
  events: ElectricEventResponse[];
  selectedEventId: string;
  loading: boolean;
  errorMessage: string;
}

/** Construye una fecha ISO con desplazamiento local para inicializar el rango por defecto.
 *
 * Args:
 *     offsetDays (number): Días de desplazamiento respecto al momento actual.
 *
 * Returns:
 *     string: Cadena ISO con zona horaria local.
 */
function buildDefaultIsoRange(offsetDays: number): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const offsetMinutes: number = -date.getTimezoneOffset();
  const sign: string = offsetMinutes >= 0 ? "+" : "-";
  const absMinutes: number = Math.abs(offsetMinutes);
  const hhOffset: string = String(Math.floor(absMinutes / 60)).padStart(2, "0");
  const mmOffset: string = String(absMinutes % 60).padStart(2, "0");

  const year: number = date.getFullYear();
  const month: string = String(date.getMonth() + 1).padStart(2, "0");
  const day: string = String(date.getDate()).padStart(2, "0");
  const hh: string = String(date.getHours()).padStart(2, "0");
  const mm: string = String(date.getMinutes()).padStart(2, "0");
  const ss: string = String(date.getSeconds()).padStart(2, "0");

  return `${year}-${month}-${day}T${hh}:${mm}:${ss}${sign}${hhOffset}:${mmOffset}`;
}

/** Define la vista `EventHistoryView` orquestando únicamente los componentes de histórico.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración de la vista `EventHistoryView`.
 */
export const EventHistoryViewLogic = defineComponent({
  name: "EventHistoryView",
  components: {
    EventFiltersForm,
    EventHistoryTable,
    EventDetailPanel,
  },
  data(): EventHistoryViewState {
    return {
      startDate: buildDefaultIsoRange(-30),
      endDate: buildDefaultIsoRange(0),
      eventTypeFilter: "",
      skip: 0,
      limit: 50,
      totalCount: 0,
      events: [],
      selectedEventId: "",
      loading: false,
      errorMessage: "",
    };
  },
  computed: {
    /** Aplica el filtro de tipo de evento seleccionado sobre la página cargada.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     ElectricEventResponse[]: Lista filtrada de eventos para la tabla.
     */
    visibleEvents(): ElectricEventResponse[] {
      if (!this.eventTypeFilter) {
        return this.events;
      }
      return this.events.filter((item) => item.event_type === this.eventTypeFilter);
    },
  },
  mounted(): void {
    void this.fetchHistory();
  },
  methods: {
    /** Consulta el histórico paginado de eventos eléctricos desde `electricEventsService`.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     Promise<void>: Actualiza `events`, `totalCount` o `errorMessage`.
     */
    async fetchHistory(): Promise<void> {
      this.loading = true;
      this.errorMessage = "";

      try {
        const res: ElectricEventListResponse = await electricEventsService.getEventHistory({
          startDate: this.startDate,
          endDate: this.endDate,
          skip: this.skip,
          limit: this.limit,
        });
        this.events = res.events ?? [];
        this.totalCount = res.count ?? this.events.length;
      } catch (error: unknown) {
        this.errorMessage =
          error instanceof Error ? error.message : "No se pudo cargar el histórico de eventos.";
      } finally {
        this.loading = false;
      }
    },

    /** Recibe los filtros de `EventFiltersForm` y ejecuta una nueva consulta desde `skip = 0`.
     *
     * Args:
     *     filters (EventFilterValues): Valores emitidos por el formulario de filtros.
     *
     * Returns:
     *     Promise<void>: Actualiza filtros y recarga el histórico.
     */
    async handleApplyFilters(filters: EventFilterValues): Promise<void> {
      this.startDate = filters.startDate;
      this.endDate = filters.endDate;
      this.eventTypeFilter = filters.eventType;
      this.limit = filters.limit;
      this.skip = 0;
      await this.fetchHistory();
    },

    /** Actualiza el desplazamiento de paginación y consulta la página correspondiente.
     *
     * Args:
     *     nextSkip (number): Nuevo desplazamiento `skip`.
     *
     * Returns:
     *     Promise<void>: Recarga la página solicitada.
     */
    async handlePageChange(nextSkip: number): Promise<void> {
      this.skip = nextSkip;
      await this.fetchHistory();
    },

    /** Selecciona un evento para inspeccionar su detalle en `EventDetailPanel`.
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

    /** Cierra el panel de detalle limpiando el identificador seleccionado.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     void: Restablece `selectedEventId`.
     */
    handleCloseDetail(): void {
      this.selectedEventId = "";
    },
  },
});
