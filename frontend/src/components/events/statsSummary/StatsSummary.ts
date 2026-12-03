/** Lógica del componente de resumen estadístico calculado desde la lista de eventos eléctricos. */

import { defineComponent, type PropType } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import { EventTypeValues, type ElectricEventResponse } from "../../../api/schemas.ts";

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
    /** Calcula los totales por tipo de falla eléctrica a partir de `events`.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     StatsSummaryData: Conteo total y desglose por tipo de evento.
     */
    computedStats(): StatsSummaryData {
      let cutsCount = 0;
      let voltageDropsCount = 0;
      let fluctuationsCount = 0;

      for (const item of this.events) {
        if (item.event_type === EventTypeValues.CORTE) {
          cutsCount += 1;
        } else if (item.event_type === EventTypeValues.CAIDA_TENSION) {
          voltageDropsCount += 1;
        } else if (item.event_type === EventTypeValues.FLUCTUACION) {
          fluctuationsCount += 1;
        }
      }

      return {
        totalEvents: this.events.length,
        cutsCount,
        voltageDropsCount,
        fluctuationsCount,
      };
    },
  },
});
