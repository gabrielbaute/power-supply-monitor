/** Lógica del componente de tabla paginada para el histórico de eventos eléctricos. */

import { defineComponent, type PropType } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import type { ElectricEventResponse } from "../../api/schemas.ts";

/** Define la lógica y paginación de `EventHistoryTable`.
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
  },
  methods: {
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
