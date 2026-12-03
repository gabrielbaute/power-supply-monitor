/** Lógica del componente de pie de página que muestra la versión del servidor desde la API. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";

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
    isLoadingVersion: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    /** Formatea la etiqueta de versión del servidor para su visualización en el pie de página.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     string: Texto de versión formateado o estado de carga/no disponible.
     */
    versionLabel(): string {
      if (this.isLoadingVersion) {
        return "Consultando versión...";
      }
      if (this.serverVersion && this.serverVersion.trim() !== "") {
        return `API v${this.serverVersion.trim()}`;
      }
      return "Versión no disponible";
    },
  },
});
