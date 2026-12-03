/** Lógica del componente de filtros para la consulta de eventos eléctricos. */

import { defineComponent, type PropType } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import { EventTypeValues, type EventType } from "../../api/schemas.ts";

/** Valores emitidos por el formulario de filtros de eventos. */
export interface EventFilterValues {
  startDate: string;
  endDate: string;
  eventType: EventType | "";
  limit: number;
}

/** Estado interno del formulario de filtros. */
interface EventFiltersFormState {
  startDate: string;
  endDate: string;
  eventType: EventType | "";
  limit: number;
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
    loading: {
      type: Boolean,
      default: false,
    },
  },
  emits: ["apply-filters"],
  data(): EventFiltersFormState {
    return {
      startDate: this.initialStartDate,
      endDate: this.initialEndDate,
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
    /** Emite los filtros actuales hacia la vista contenedora.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     void: Emite `apply-filters` con los valores seleccionados.
     */
    handleApply(): void {
      this.$emit("apply-filters", {
        startDate: this.startDate,
        endDate: this.endDate,
        eventType: this.eventType,
        limit: Number(this.limit) || 50,
      } satisfies EventFilterValues);
    },
  },
});
