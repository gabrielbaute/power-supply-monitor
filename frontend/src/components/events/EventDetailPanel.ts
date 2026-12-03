/** Lógica del componente de detalle de un evento eléctrico específico. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import type { ElectricEventResponse } from "../../api/schemas.ts";
import { electricEventsService } from "../../services/electric_events.service.ts";

/** Estado interno del panel de detalle de evento. */
interface EventDetailPanelState {
  detail: ElectricEventResponse | null;
  loading: boolean;
  errorMessage: string;
}

/** Define la carga y visualización del detalle de un evento en `EventDetailPanel`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del componente `EventDetailPanel`.
 */
export const EventDetailPanelLogic = defineComponent({
  name: "EventDetailPanel",
  props: {
    eventId: {
      type: String,
      default: "",
    },
  },
  emits: ["close"],
  data(): EventDetailPanelState {
    return {
      detail: null,
      loading: false,
      errorMessage: "",
    };
  },
  watch: {
    /** Recarga el detalle cuando cambia el `eventId` recibido por prop.
     *
     * Args:
     *     newId (string): Nuevo identificador UUID de evento.
     *
     * Returns:
     *     void: Dispara `fetchDetail` si hay un identificador válido.
     */
    eventId: {
      immediate: true,
      handler(newId: string): void {
        if (newId && newId.trim() !== "") {
          void this.fetchDetail(newId.trim());
        } else {
          this.detail = null;
          this.errorMessage = "";
        }
      },
    },
  },
  methods: {
    /** Consulta el detalle del evento en `electricEventsService.getEventDetail`.
     *
     * Args:
     *     targetId (string): Identificador UUID del evento eléctrico.
     *
     * Returns:
     *     Promise<void>: Actualiza `detail` o `errorMessage`.
     */
    async fetchDetail(targetId: string): Promise<void> {
      this.loading = true;
      this.errorMessage = "";

      try {
        this.detail = await electricEventsService.getEventDetail(targetId);
      } catch (error: unknown) {
        this.detail = null;
        this.errorMessage =
          error instanceof Error ? error.message : "No se pudo obtener el detalle del evento.";
      } finally {
        this.loading = false;
      }
    },
  },
});
