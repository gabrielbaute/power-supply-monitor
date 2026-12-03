/** Lógica del componente de tabla paginada con barras de duración relativa y % del día. */

import { defineComponent, type PropType } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import { EventTypeValues, type ElectricEventResponse, type EventType } from "../../api/schemas.ts";

/** Duración total de una jornada de 24 horas en milisegundos. */
const DAY_MS = 24 * 60 * 60 * 1000;

/** Estilos visuales asociados a cada tipo de evento eléctrico. */
interface EventBadgeStyle {
  label: string;
  badgeClass: string;
  dotClass: string;
  barClass: string;
}

/** Define la lógica, formateo humano, métricas de duración y paginación de `EventHistoryTable`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del componente `EventHistoryTable`.
 */
export const EventHistoryTableLogic = defineComponent({
  name: "EventHistoryTable",
  props: {
    events: {
      type: Array as PropType<ElectricEventResponse[]>,
      default: (): ElectricEventResponse[] => [],
    },
    totalCount: {
      type: Number,
      default: 0,
    },
    skip: {
      type: Number,
      default: 0,
    },
    limit: {
      type: Number,
      default: 50,
    },
    selectedEventId: {
      type: String,
      default: "",
    },
    loading: {
      type: Boolean,
      default: false,
    },
  },
  emits: ["select-event", "page-change"],
  computed: {
    /** Número de página actual (base 1).
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     number: Página activa calculada desde `skip` y `limit`.
     */
    currentPage(): number {
      const safeLimit: number = this.limit > 0 ? this.limit : 50;
      return Math.floor(this.skip / safeLimit) + 1;
    },

    /** Indica si existe una página anterior disponible.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     boolean: `true` si `skip` es mayor que cero.
     */
    canGoPrev(): boolean {
      return this.skip > 0;
    },

    /** Indica si existen más registros para avanzar a la siguiente página.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     boolean: `true` si `skip + limit < totalCount`.
     */
    canGoNext(): boolean {
      return this.skip + this.limit < this.totalCount;
    },

    /** Duración máxima en milisegundos dentro de los eventos visibles para escalar las barras.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     number: Duración máxima en ms o `1` si no hay eventos con duración.
     */
    maxDurationMs(): number {
      let maxMs = 0;
      for (const item of this.events) {
        const ms: number = this.computeDurationMs(item);
        if (ms > maxMs) {
          maxMs = ms;
        }
      }
      return maxMs > 0 ? maxMs : 1;
    },
  },
  methods: {
    /** Calcula la duración en milisegundos de un evento eléctrico.
     *
     * Args:
     *     event (ElectricEventResponse): Registro de evento eléctrico.
     *
     * Returns:
     *     number: Duración en milisegundos (usa `Date.now()` si sigue en curso).
     */
    computeDurationMs(event: ElectricEventResponse): number {
      const startMs: number = new Date(event.start_timestamp).getTime();
      const endMs: number = event.end_timestamp
        ? new Date(event.end_timestamp).getTime()
        : Date.now();
      if (Number.isNaN(startMs) || Number.isNaN(endMs) || endMs <= startMs) {
        return 0;
      }
      return endMs - startMs;
    },

    /** Formatea una duración en milisegundos a texto legible (`2h 15m` o `45s`).
     *
     * Args:
     *     event (ElectricEventResponse): Registro de evento eléctrico.
     *
     * Returns:
     *     string: Duración legible para el usuario.
     */
    formatDuration(event: ElectricEventResponse): string {
      const totalSeconds: number = Math.floor(this.computeDurationMs(event) / 1000);
      if (totalSeconds <= 0) {
        return event.end_timestamp ? "< 1s" : "En curso";
      }
      const hours: number = Math.floor(totalSeconds / 3600);
      const minutes: number = Math.floor((totalSeconds % 3600) / 60);
      const seconds: number = totalSeconds % 60;

      if (hours > 0) {
        return `${hours}h ${String(minutes).padStart(2, "0")}m`;
      }
      if (minutes > 0) {
        return `${minutes}m ${String(seconds).padStart(2, "0")}s`;
      }
      return `${seconds}s`;
    },

    /** Calcula el ancho porcentual de la barra de duración relativa al evento más largo.
     *
     * Args:
     *     event (ElectricEventResponse): Registro de evento eléctrico.
     *
     * Returns:
     *     string: Porcentaje CSS entre `4%` y `100%`.
     */
    durationBarWidth(event: ElectricEventResponse): string {
      const ms: number = this.computeDurationMs(event);
      if (ms <= 0) {
        return "4%";
      }
      const pct: number = Math.max(4, Math.min(100, Math.round((ms / this.maxDurationMs) * 100)));
      return `${pct}%`;
    },

    /** Calcula el porcentaje del día (24 horas) representado por la duración del evento.
     *
     * Args:
     *     event (ElectricEventResponse): Registro de evento eléctrico.
     *
     * Returns:
     *     number: Porcentaje del día de 24h (`0` a `100`).
     */
    daySharePercent(event: ElectricEventResponse): number {
      const ms: number = this.computeDurationMs(event);
      if (ms <= 0) {
        return 0;
      }
      const rawPct: number = (ms / DAY_MS) * 100;
      return Math.min(100, Number(rawPct.toFixed(1)));
    },

    /** Formatea el porcentaje del día para mostrarlo junto a la segunda barra.
     *
     * Args:
     *     event (ElectricEventResponse): Registro de evento eléctrico.
     *
     * Returns:
     *     string: Etiqueta legible del porcentaje del día (24h).
     */
    formatDayShareLabel(event: ElectricEventResponse): string {
      const pct: number = this.daySharePercent(event);
      if (pct > 0 && pct < 0.1) {
        return "< 0.1% del día";
      }
      return `${pct}% del día`;
    },

    /** Calcula el ancho visual de la segunda barra correspondiente al porcentaje del día.
     *
     * Args:
     *     event (ElectricEventResponse): Registro de evento eléctrico.
     *
     * Returns:
     *     string: Porcentaje CSS entre `2%` y `100%`.
     */
    dayShareBarWidth(event: ElectricEventResponse): string {
      const pct: number = this.daySharePercent(event);
      if (pct <= 0) {
        return "2%";
      }
      return `${Math.max(2, Math.min(100, Math.round(pct)))}%`;
    },

    /** Formatea una marca ISO a fecha y hora local legible.
     *
     * Args:
     *     rawTimestamp (string | null | undefined): Marca temporal ISO.
     *
     * Returns:
     *     string: Fecha formateada (`DD/MM/YYYY, HH:mm:ss`) o `"En curso"`.
     */
    formatHumanDate(rawTimestamp?: string | null): string {
      if (!rawTimestamp) {
        return "En curso";
      }
      const parsed = new Date(rawTimestamp);
      if (Number.isNaN(parsed.getTime())) {
        return rawTimestamp;
      }
      return parsed.toLocaleString("es-VE", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    },

    /** Devuelve las clases y etiqueta visual según el tipo de evento eléctrico.
     *
     * Args:
     *     eventType (EventType): Tipo de evento eléctrico.
     *
     * Returns:
     *     EventBadgeStyle: Clases Tailwind y etiqueta legible.
     */
    getEventStyle(eventType: EventType): EventBadgeStyle {
      if (eventType === EventTypeValues.CORTE) {
        return {
          label: "Corte",
          badgeClass: "border-rose-500/30 bg-rose-500/10 text-rose-300",
          dotClass: "bg-rose-400",
          barClass: "bg-rose-400",
        };
      }
      if (eventType === EventTypeValues.CAIDA_TENSION) {
        return {
          label: "Caída tensión",
          badgeClass: "border-amber-500/30 bg-amber-500/10 text-amber-300",
          dotClass: "bg-amber-400",
          barClass: "bg-amber-400",
        };
      }
      return {
        label: "Fluctuación",
        badgeClass: "border-sky-500/30 bg-sky-500/10 text-sky-300",
        dotClass: "bg-sky-400",
        barClass: "bg-sky-400",
      };
    },

    /** Emite la selección de un evento para cargar su detalle.
     *
     * Args:
     *     eventId (string): Identificador UUID del evento seleccionado.
     *
     * Returns:
     *     void: Emite `select-event` con `eventId`.
     */
    onSelectEvent(eventId: string): void {
      this.$emit("select-event", eventId);
    },

    /** Emite un nuevo desplazamiento `skip` al cambiar de página.
     *
     * Args:
     *     nextSkip (number): Nuevo valor de `skip` solicitado.
     *
     * Returns:
     *     void: Emite `page-change` si `nextSkip` es válido.
     */
    onChangePage(nextSkip: number): void {
      if (nextSkip < 0) {
        return;
      }
      this.$emit("page-change", nextSkip);
    },
  },
});
