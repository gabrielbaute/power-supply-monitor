/** Lógica del componente de visualización de distribución/serie de eventos eléctricos. */

import { defineComponent, type PropType } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import type { EventType } from "../../api/schemas.ts";

/** Punto de datos para representar la frecuencia de un tipo de evento eléctrico. */
export interface EventChartSeriesItem {
  eventType: EventType;
  label: string;
  count: number;
}

/** Define la lógica y propiedades del componente `EventChart`.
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
    series: {
      type: Array as PropType<EventChartSeriesItem[]>,
      default: (): EventChartSeriesItem[] => [],
    },
    loading: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    /** Calcula el valor máximo de la serie para escalar proporcionalmente las barras.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     number: Conteo máximo encontrado o `1` si todos son cero para evitar división por cero.
     */
    maxCount(): number {
      const highest: number = this.series.reduce(
        (acc: number, item: EventChartSeriesItem) => (item.count > acc ? item.count : acc),
        0,
      );
      return highest > 0 ? highest : 1;
    },
  },
  methods: {
    /** Calcula el ancho porcentual de barra correspondiente a un elemento de la serie.
     *
     * Args:
     *     count (number): Cantidad de eventos del elemento.
     *
     * Returns:
     *     string: Porcentaje CSS válido (`0%` a `100%`).
     */
    barWidthPercent(count: number): string {
      const ratio: number = Math.max(0, Math.min(1, count / this.maxCount));
      return `${Math.round(ratio * 100)}%`;
    },
  },
});
