/** Lógica del componente modal de detalle de un evento eléctrico específico. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import type { ElectricEventResponse } from "../../api/schemas.ts";
import { electricEventsService } from "../../services/electric_events.service.ts";

/** Estado interno del modal de detalle de evento. */
interface EventDetailPanelState {
  detail: ElectricEventResponse | null;
  loading: boolean;
  errorMessage: string;
}

/** Define la carga, cierre con Escape/backdrop y visualización en modal de `EventDetailPanel`.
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
  mounted(): void {
    if (typeof window !== "undefined") {
      window.addEventListener("keydown", this.onKeyDown);
    }
  },
  beforeUnmount(): void {
    if (typeof window !== "undefined") {
      window.removeEventListener("keydown", this.onKeyDown);
    }
  },
  methods: {
    /** Cierra el modal al pulsar `Escape` cuando está abierto.
     *
     * Args:
     *     event (KeyboardEvent): Evento de teclado del navegador.
     *
     * Returns:
     *     void: Emite `close` si se presiona `Escape` y hay un `eventId` activo.
     */
    onKeyDown(event: KeyboardEvent): void {
      if (event.key === "Escape" && this.eventId) {
        this.$emit("close");
      }
    },

    /** Cierra el modal al hacer clic directamente sobre el fondo oscurecido.
     *
     * Args:
     *     event (MouseEvent): Evento de clic del ratón.
     *
     * Returns:
     *     void: Emite `close` si el clic ocurrió en el backdrop.
     */
    onBackdropClick(event: MouseEvent): void {
      if (event.target === event.currentTarget) {
        this.$emit("close");
      }
    },

    /** Formatea una marca ISO a fecha y hora local legible dentro del modal.
     *
     * Args:
     *     rawTimestamp (string | null | undefined): Marca temporal ISO.
     *
     * Returns:
     *     string: Fecha formateada o `"En curso"`.
     */
    formatHumanDate(rawTimestamp?: string | null): string {
      if (!rawTimestamp) {
        return "En curso";
      }
      const parsed = new Date(rawTimestamp);
      if (Number.isNaN(parsed.getTime())) {
        return rawTimestamp;
      }
      return parsed.toLocaleString("es-VE", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    },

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
