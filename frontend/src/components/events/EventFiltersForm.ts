/** Lógica del componente de filtros humanos (datetime-local y rangos rápidos) para eventos eléctricos. */

import { defineComponent, type PropType } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import { EventTypeValues, type EventType } from "../../api/schemas.ts";

/** Valores emitidos por el formulario de filtros de eventos en formato ISO con zona horaria. */
export interface EventFilterValues {
  startDate: string;
  endDate: string;
  eventType: EventType | "";
  limit: number;
}

/** Estado interno del formulario de filtros usando valores `YYYY-MM-DDTHH:mm`. */
interface EventFiltersFormState {
  startLocal: string;
  endLocal: string;
  eventType: EventType | "";
  limit: number;
}

/** Convierte una fecha `Date` al formato local requerido por `<input type="datetime-local">`.
 *
 * Args:
 *     date (Date): Objeto de fecha a formatear.
 *
 * Returns:
 *     string: Cadena `YYYY-MM-DDTHH:mm` en hora local.
 */
function formatDateToLocalInput(date: Date): string {
  const year: number = date.getFullYear();
  const month: string = String(date.getMonth() + 1).padStart(2, "0");
  const day: string = String(date.getDate()).padStart(2, "0");
  const hours: string = String(date.getHours()).padStart(2, "0");
  const minutes: string = String(date.getMinutes()).padStart(2, "0");
  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

/** Convierte una cadena ISO o `datetime-local` al formato `YYYY-MM-DDTHH:mm` para el input.
 *
 * Args:
 *     rawIso (string): Cadena de fecha inicial.
 *     fallbackDaysOffset (number): Días de desplazamiento si `rawIso` está vacío o es inválido.
 *
 * Returns:
 *     string: Cadena `YYYY-MM-DDTHH:mm` válida.
 */
function normalizeToLocalInput(rawIso: string, fallbackDaysOffset: number): string {
  if (rawIso && rawIso.trim() !== "") {
    const parsed = new Date(rawIso);
    if (!Number.isNaN(parsed.getTime())) {
      return formatDateToLocalInput(parsed);
    }
  }
  const fallback = new Date();
  fallback.setDate(fallback.getDate() + fallbackDaysOffset);
  return formatDateToLocalInput(fallback);
}

/** Convierte un valor `YYYY-MM-DDTHH:mm` a ISO-8601 con desplazamiento horario local.
 *
 * Args:
 *     localValue (string): Valor proveniente de `<input type="datetime-local">`.
 *
 * Returns:
 *     string: Cadena ISO con zona horaria (por ejemplo `2026-12-03T10:30:00-04:00`).
 */
function localInputToIsoWithOffset(localValue: string): string {
  const date = new Date(localValue);
  if (Number.isNaN(date.getTime())) {
    return localValue;
  }

  const offsetMinutes: number = -date.getTimezoneOffset();
  const sign: string = offsetMinutes >= 0 ? "+" : "-";
  const absMinutes: number = Math.abs(offsetMinutes);
  const offsetHours: string = String(Math.floor(absMinutes / 60)).padStart(2, "0");
  const offsetMins: string = String(absMinutes % 60).padStart(2, "0");

  const year: number = date.getFullYear();
  const month: string = String(date.getMonth() + 1).padStart(2, "0");
  const day: string = String(date.getDate()).padStart(2, "0");
  const hh: string = String(date.getHours()).padStart(2, "0");
  const mm: string = String(date.getMinutes()).padStart(2, "0");
  const ss: string = String(date.getSeconds()).padStart(2, "0");

  return `${year}-${month}-${day}T${hh}:${mm}:${ss}${sign}${offsetHours}:${offsetMins}`;
}

/** Define la lógica y estado de `EventFiltersForm`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del componente `EventFiltersForm`.
 */
export const EventFiltersFormLogic = defineComponent({
  name: "EventFiltersForm",
  props: {
    initialStartDate: {
      type: String,
      default: "",
    },
    initialEndDate: {
      type: String,
      default: "",
    },
    initialEventType: {
      type: String as PropType<EventType | "">,
      default: "",
    },
    initialLimit: {
      type: Number,
      default: 50,
    },
    defaultDays: {
      type: Number,
      default: 30,
    },
    showLimitControl: {
      type: Boolean,
      default: true,
    },
    loading: {
      type: Boolean,
      default: false,
    },
  },
  emits: ["apply-filters"],
  data(): EventFiltersFormState {
    return {
      startLocal: normalizeToLocalInput(this.initialStartDate, -this.defaultDays),
      endLocal: normalizeToLocalInput(this.initialEndDate, 0),
      eventType: this.initialEventType,
      limit: this.initialLimit,
    };
  },
  computed: {
    /** Lista de tipos de evento disponibles para filtrar.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     Array<{ value: EventType; label: string }>: Opciones de tipo de evento.
     */
    eventTypeOptions(): Array<{ value: EventType; label: string }> {
      return [
        { value: EventTypeValues.CORTE, label: "Corte eléctrico" },
        { value: EventTypeValues.CAIDA_TENSION, label: "Caída de tensión" },
        { value: EventTypeValues.FLUCTUACION, label: "Fluctuación" },
      ];
    },
  },
  methods: {
    /** Aplica un rango rápido en días hacia atrás desde el instante actual y dispara la consulta.
     *
     * Args:
     *     days (number): Cantidad de días hacia atrás (0 = inicio del día actual).
     *
     * Returns:
     *     void: Actualiza los selectores de fecha y emite `apply-filters`.
     */
    applyQuickRange(days: number): void {
      const now = new Date();
      const start = new Date(now);
      if (days === 0) {
        start.setHours(0, 0, 0, 0);
      } else {
        start.setDate(start.getDate() - days);
      }
      this.startLocal = formatDateToLocalInput(start);
      this.endLocal = formatDateToLocalInput(now);
      this.handleApply();
    },

    /** Convierte las fechas locales a ISO con zona horaria y emite los filtros seleccionados.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     void: Emite `apply-filters` con `EventFilterValues`.
     */
    handleApply(): void {
      this.$emit("apply-filters", {
        startDate: localInputToIsoWithOffset(this.startLocal),
        endDate: localInputToIsoWithOffset(this.endLocal),
        eventType: this.eventType,
        limit: Number(this.limit) || 50,
      } satisfies EventFilterValues);
    },
  },
});
