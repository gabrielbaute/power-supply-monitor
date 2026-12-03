/** Lógica del componente de indicadores extremos y estabilidad diaria del suministro eléctrico. */

import { defineComponent, type PropType } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import { EventTypeValues, type ElectricEventResponse, type EventType } from "../../../api/schemas.ts";

/** Milisegundos contenidos en un día calendario. */
const DAY_MS = 24 * 60 * 60 * 1000;

/** Descripción de un evento extremo (más largo o más corto). */
interface ExtremeEventSummary {
  hasData: boolean;
  durationLabel: string;
  typeLabel: string;
  dateLabel: string;
}

/** Conjunto de métricas calculadas para `EventsInsightsCard`. */
interface EventsInsightsMetrics {
  longestEvent: ExtremeEventSummary;
  shortestEvent: ExtremeEventSummary;
  peakDayLabel: string;
  peakDayCount: number;
  daysWithoutEvents: number;
  totalRangeDays: number;
  stableDaysPercent: number;
}

/** Formatea una duración en milisegundos a texto legible (`4h 12m`, `18m 05s` o `32s`).
 *
 * Args:
 *     durationMs (number): Duración en milisegundos.
 *
 * Returns:
 *     string: Cadena legible de duración.
 */
function formatDurationLabel(durationMs: number): string {
  const totalSeconds: number = Math.max(0, Math.floor(durationMs / 1000));
  if (totalSeconds === 0) {
    return "< 1s";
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
}

/** Traduce el código `EventType` a una etiqueta corta en español.
 *
 * Args:
 *     eventType (EventType): Tipo de evento eléctrico.
 *
 * Returns:
 *     string: Etiqueta legible.
 */
function resolveTypeLabel(eventType: EventType): string {
  if (eventType === EventTypeValues.CORTE) return "Corte";
  if (eventType === EventTypeValues.CAIDA_TENSION) return "Caída de tensión";
  return "Fluctuación";
}

/** Construye una clave local `YYYY-MM-DD` para agrupar eventos por día calendario.
 *
 * Args:
 *     date (Date): Fecha a convertir.
 *
 * Returns:
 *     string: Clave de fecha local `YYYY-MM-DD`.
 */
function toLocalDayKey(date: Date): string {
  const year: number = date.getFullYear();
  const month: string = String(date.getMonth() + 1).padStart(2, "0");
  const day: string = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Define la lógica y cálculos de extremos y estabilidad diaria en `EventsInsightsCard`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del componente `EventsInsightsCard`.
 */
export const EventsInsightsCardLogic = defineComponent({
  name: "EventsInsightsCard",
  props: {
    events: {
      type: Array as PropType<ElectricEventResponse[]>,
      default: (): ElectricEventResponse[] => [],
    },
    startDate: {
      type: String,
      default: "",
    },
    endDate: {
      type: String,
      default: "",
    },
    loading: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    /** Calcula evento más largo, más corto, día con más eventos y días sin eventos.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     EventsInsightsMetrics: Métricas resumidas para presentar en la tarjeta.
     */
    insights(): EventsInsightsMetrics {
      let longestItem: ElectricEventResponse | null = null;
      let longestMs = -1;
      let shortestItem: ElectricEventResponse | null = null;
      let shortestMs = Number.POSITIVE_INFINITY;

      const countsByDay = new Map<string, number>();

      for (const item of this.events) {
        const startObj = new Date(item.start_timestamp);
        if (!Number.isNaN(startObj.getTime())) {
          const dayKey: string = toLocalDayKey(startObj);
          countsByDay.set(dayKey, (countsByDay.get(dayKey) ?? 0) + 1);
        }

        if (item.end_timestamp) {
          const startMs: number = startObj.getTime();
          const endMs: number = new Date(item.end_timestamp).getTime();
          if (!Number.isNaN(startMs) && !Number.isNaN(endMs) && endMs >= startMs) {
            const durationMs: number = endMs - startMs;
            if (durationMs > longestMs) {
              longestMs = durationMs;
              longestItem = item;
            }
            if (durationMs < shortestMs) {
              shortestMs = durationMs;
              shortestItem = item;
            }
          }
        }
      }

      let peakDayKey = "";
      let peakDayCount = 0;
      for (const [dayKey, count] of countsByDay.entries()) {
        if (count > peakDayCount) {
          peakDayCount = count;
          peakDayKey = dayKey;
        }
      }

      const startRange = new Date(this.startDate);
      const endRange = new Date(this.endDate);
      let totalRangeDays = 30;
      if (!Number.isNaN(startRange.getTime()) && !Number.isNaN(endRange.getTime()) && endRange >= startRange) {
        const startMidnight = new Date(startRange.getFullYear(), startRange.getMonth(), startRange.getDate());
        const endMidnight = new Date(endRange.getFullYear(), endRange.getMonth(), endRange.getDate());
        totalRangeDays = Math.max(1, Math.round((endMidnight.getTime() - startMidnight.getTime()) / DAY_MS) + 1);
      }

      const daysWithEvents: number = countsByDay.size;
      const daysWithoutEvents: number = Math.max(0, totalRangeDays - daysWithEvents);
      const stableDaysPercent: number = Math.round((daysWithoutEvents / totalRangeDays) * 100);

      return {
        longestEvent: longestItem
          ? {
              hasData: true,
              durationLabel: formatDurationLabel(longestMs),
              typeLabel: resolveTypeLabel(longestItem.event_type),
              dateLabel: new Date(longestItem.start_timestamp).toLocaleDateString("es-VE", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
              }),
            }
          : { hasData: false, durationLabel: "Sin registros", typeLabel: "-", dateLabel: "-" },
        shortestEvent: shortestItem
          ? {
              hasData: true,
              durationLabel: formatDurationLabel(shortestMs),
              typeLabel: resolveTypeLabel(shortestItem.event_type),
              dateLabel: new Date(shortestItem.start_timestamp).toLocaleDateString("es-VE", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
              }),
            }
          : { hasData: false, durationLabel: "Sin registros", typeLabel: "-", dateLabel: "-" },
        peakDayLabel: peakDayKey
          ? new Date(`${peakDayKey}T12:00:00`).toLocaleDateString("es-VE", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
            })
          : "Sin incidencias",
        peakDayCount,
        daysWithoutEvents,
        totalRangeDays,
        stableDaysPercent,
      };
    },
  },
});
