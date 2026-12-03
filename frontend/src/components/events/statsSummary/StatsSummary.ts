/** Lógica del componente de resumen estadístico de eventos eléctricos. */

import { defineComponent, type PropType } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";

/** Métricas agregadas mostradas en las tarjetas de resumen. */
export interface StatsSummaryData {
  totalEvents: number;
  cutsCount: number;
  voltageDropsCount: number;
  fluctuationsCount: number;
}

/** Define la lógica y propiedades del componente `StatsSummary`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del componente `StatsSummary`.
 */
export const StatsSummaryLogic = defineComponent({
  name: "StatsSummary",
  props: {
    stats: {
      type: Object as PropType<StatsSummaryData>,
      default: (): StatsSummaryData => ({
        totalEvents: 0,
        cutsCount: 0,
        voltageDropsCount: 0,
        fluctuationsCount: 0,
      }),
    },
    loading: {
      type: Boolean,
      default: false,
    },
  },
});
