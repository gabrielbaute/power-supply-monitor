/** Lógica del componente compacto de distribución de eventos eléctricos por tipo. */

import { defineComponent, type PropType } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import { EventTypeValues, type ElectricEventResponse, type EventType } from "../../../api/schemas.ts";

/** Elemento calculado de distribución por tipo de evento. */
export interface EventChartSeriesItem {
  eventType: EventType;
  label: string;
  count: number;
  percentage: number;
  barClass: string;
}

/** Define la lógica del componente compacto `EventChart`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del componente `EventChart`.
 */
export const EventChartLogic = defineComponent({
  name: "EventChart",
  props: {
    events: {
      type: Array as PropType<ElectricEventResponse[]>,
      default: (): ElectricEventResponse[] => [],
    },
    loading: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    /** Calcula los conteos y porcentajes por tipo directamente desde `events`.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     EventChartSeriesItem[]: Serie de distribución por tipo de falla.
     */
    series(): EventChartSeriesItem[] {
      let cuts = 0;
      let drops = 0;
      let fluctuations = 0;

      for (const item of this.events) {
        if (item.event_type === EventTypeValues.CORTE) {
          cuts += 1;
        } else if (item.event_type === EventTypeValues.CAIDA_TENSION) {
          drops += 1;
        } else if (item.event_type === EventTypeValues.FLUCTUACION) {
          fluctuations += 1;
        }
      }

      const total: number = Math.max(1, this.events.length);
      return [
        {
          eventType: EventTypeValues.CORTE,
          label: "Cortes",
          count: cuts,
          percentage: this.events.length > 0 ? Math.round((cuts / total) * 100) : 0,
          barClass: "bg-rose-400",
        },
        {
          eventType: EventTypeValues.CAIDA_TENSION,
          label: "Caídas de tensión",
          count: drops,
          percentage: this.events.length > 0 ? Math.round((drops / total) * 100) : 0,
          barClass: "bg-amber-400",
        },
        {
          eventType: EventTypeValues.FLUCTUACION,
          label: "Fluctuaciones",
          count: fluctuations,
          percentage: this.events.length > 0 ? Math.round((fluctuations / total) * 100) : 0,
          barClass: "bg-sky-400",
        },
      ];
    },
  },
});
