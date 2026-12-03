/** Lógica del componente de pie de página que muestra las versiones de backend y frontend. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import { aboutService } from "../../../services/about.service.ts";

/** Define la lógica y propiedades del componente `AppFooter`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del componente `AppFooter`.
 */
export const AppFooterLogic = defineComponent({
  name: "AppFooter",
  props: {
    serverVersion: {
      type: String,
      default: "",
    },
    frontendVersion: {
      type: String,
      default: (): string => aboutService.frontendVersion,
    },
    isLoadingVersion: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    /** Formatea la etiqueta de versión del servidor obtenida desde `/api/v1/health`.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     string: Texto formateado de versión del backend.
     */
    backendVersionLabel(): string {
      if (this.isLoadingVersion) {
        return "Backend: consultando...";
      }
      if (this.serverVersion && this.serverVersion.trim() !== "") {
        return `Backend v${this.serverVersion.trim()}`;
      }
      return "Backend: no disponible";
    },

    /** Formatea la etiqueta de versión del cliente frontend.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     string: Texto formateado de versión del frontend.
     */
    frontendVersionLabel(): string {
      const version: string = this.frontendVersion.trim() || aboutService.frontendVersion;
      return `Frontend v${version}`;
    },
  },
});
