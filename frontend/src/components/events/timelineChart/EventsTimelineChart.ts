/** Lógica de la gráfica temporal diaria de cortes, caídas y fluctuaciones en SVG. */

import { defineComponent, type PropType } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import { EventTypeValues, type ElectricEventResponse } from "../../../api/schemas.ts";

/** Milisegundos de un día calendario. */
const DAY_MS = 24 * 60 * 60 * 1000;

/** Punto diario agregado para representar barras apiladas y línea de horas afectadas. */
export interface TimelineDayBucket {
  dayKey: string;
  shortDate: string;
  cutsCount: number;
  voltageDropsCount: number;
  fluctuationsCount: number;
  totalCount: number;
  affectedHours: number;
}

/** Construye una clave local `YYYY-MM-DD`.
 *
 * Args:
 *     date (Date): Fecha a formatear.
 *
 * Returns:
 *     string: Clave de fecha local `YYYY-MM-DD`.
 */
function toDayKey(date: Date): string {
  const year: number = date.getFullYear();
  const month: string = String(date.getMonth() + 1).padStart(2, "0");
  const day: string = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Define la lógica y geometría SVG de `EventsTimelineChart`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del componente `EventsTimelineChart`.
 */
export const EventsTimelineChartLogic = defineComponent({
  name: "EventsTimelineChart",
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
  data() {
    return {
      hoveredIndex: -1 as number,
    };
  },
  computed: {
    /** Genera todos los días del rango `[startDate, endDate]` con sus conteos y horas afectadas.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     TimelineDayBucket[]: Serie temporal continua día a día.
     */
    dailyBuckets(): TimelineDayBucket[] {
      const endParsed = new Date(this.endDate || Date.now());
      const startParsed = new Date(this.startDate || endParsed.getTime() - 29 * DAY_MS);

      const startDay = new Date(startParsed.getFullYear(), startParsed.getMonth(), startParsed.getDate());
      const endDay = new Date(endParsed.getFullYear(), endParsed.getMonth(), endParsed.getDate());

      const bucketMap = new Map<string, TimelineDayBucket>();
      const totalDays: number = Math.max(
        1,
        Math.min(180, Math.round((endDay.getTime() - startDay.getTime()) / DAY_MS) + 1),
      );

      for (let i = 0; i < totalDays; i += 1) {
        const current = new Date(startDay.getTime() + i * DAY_MS);
        const key: string = toDayKey(current);
        bucketMap.set(key, {
          dayKey: key,
          shortDate: current.toLocaleDateString("es-VE", { day: "2-digit", month: "2-digit" }),
          cutsCount: 0,
          voltageDropsCount: 0,
          fluctuationsCount: 0,
          totalCount: 0,
          affectedHours: 0,
        });
      }

      for (const item of this.events) {
        const startObj = new Date(item.start_timestamp);
        if (Number.isNaN(startObj.getTime())) {
          continue;
        }
        const key: string = toDayKey(startObj);
        let bucket = bucketMap.get(key);
        if (!bucket) {
          bucket = {
            dayKey: key,
            shortDate: startObj.toLocaleDateString("es-VE", { day: "2-digit", month: "2-digit" }),
            cutsCount: 0,
            voltageDropsCount: 0,
            fluctuationsCount: 0,
            totalCount: 0,
            affectedHours: 0,
          };
          bucketMap.set(key, bucket);
        }

        if (item.event_type === EventTypeValues.CORTE) {
          bucket.cutsCount += 1;
        } else if (item.event_type === EventTypeValues.CAIDA_TENSION) {
          bucket.voltageDropsCount += 1;
        } else if (item.event_type === EventTypeValues.FLUCTUACION) {
          bucket.fluctuationsCount += 1;
        }
        bucket.totalCount += 1;

        if (item.end_timestamp) {
          const endMs: number = new Date(item.end_timestamp).getTime();
          const startMs: number = startObj.getTime();
          if (!Number.isNaN(endMs) && endMs > startMs) {
            bucket.affectedHours = Number(
              (bucket.affectedHours + (endMs - startMs) / (3600 * 1000)).toFixed(2),
            );
          }
        }
      }

      return Array.from(bucketMap.values()).sort((a, b) => a.dayKey.localeCompare(b.dayKey));
    },

    /** Máximo de eventos diarios para escalar verticalmente las barras.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     number: Valor máximo diario o `1` si todos son cero.
     */
    maxDailyEvents(): number {
      const highest: number = this.dailyBuckets.reduce(
        (acc, b) => (b.totalCount > acc ? b.totalCount : acc),
        0,
      );
      return highest > 0 ? highest : 1;
    },

    /** Máximo de horas acumuladas en un día para escalar la línea de duración.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     number: Máximo de horas diarias o `1` si es cero.
     */
    maxDailyHours(): number {
      const highest: number = this.dailyBuckets.reduce(
        (acc, b) => (b.affectedHours > acc ? b.affectedHours : acc),
        0,
      );
      return highest > 0 ? highest : 1;
    },

    /** Puntos de la polilínea SVG que representa las horas afectadas por día.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     string: Coordenadas `x,y` separadas por espacio para `<polyline>`.
     */
    hoursPolylinePoints(): string {
      const buckets = this.dailyBuckets;
      if (buckets.length === 0) {
        return "";
      }
      const chartWidth = 760;
      const chartHeight = 160;
      const leftPad = 36;
      const topPad = 16;
      const step: number = chartWidth / buckets.length;

      return buckets
        .map((bucket, idx) => {
          const x: number = leftPad + idx * step + step / 2;
          const ratio: number = Math.min(1, bucket.affectedHours / this.maxDailyHours);
          const y: number = topPad + chartHeight - ratio * chartHeight;
          return `${x.toFixed(1)},${y.toFixed(1)}`;
        })
        .join(" ");
    },

    /** Punto diario actualmente inspeccionado con el cursor.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     TimelineDayBucket | null: Día resaltado o `null`.
     */
    activeBucket(): TimelineDayBucket | null {
      if (this.hoveredIndex < 0 || this.hoveredIndex >= this.dailyBuckets.length) {
        return null;
      }
      return this.dailyBuckets[this.hoveredIndex];
    },
  },
  methods: {
    /** Calcula la coordenada X inicial de la barra de un índice diario.
     *
     * Args:
     *     index (number): Índice del día dentro de `dailyBuckets`.
     *
     * Returns:
     *     number: Coordenada X en unidades del viewBox SVG.
     */
    barX(index: number): number {
      const step: number = 760 / Math.max(1, this.dailyBuckets.length);
      return 36 + index * step + step * 0.18;
    },

    /** Calcula el ancho de cada barra diaria según la cantidad de días en ventana.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     number: Ancho en unidades del viewBox SVG.
     */
    barWidth(): number {
      const step: number = 760 / Math.max(1, this.dailyBuckets.length);
      return Math.max(3, step * 0.64);
    },

    /** Convierte un conteo de eventos en altura vertical dentro del área del gráfico SVG.
     *
     * Args:
     *     count (number): Número de eventos a escalar.
     *
     * Returns:
     *     number: Altura en unidades del viewBox SVG.
     */
    barHeight(count: number): number {
      if (count <= 0) {
        return 0;
      }
      return Math.max(4, (count / this.maxDailyEvents) * 160);
    },

    /** Determina si debe mostrarse la etiqueta de fecha en el eje X para evitar solapamientos.
     *
     * Args:
     *     index (number): Índice del día.
     *
     * Returns:
     *     boolean: `true` cuando corresponde dibujar la etiqueta en el eje X.
     */
    shouldShowXLabel(index: number): boolean {
      const total: number = this.dailyBuckets.length;
      if (total <= 10) return true;
      const interval: number = Math.ceil(total / 8);
      return index === 0 || index === total - 1 || index % interval === 0;
    },
  },
});
