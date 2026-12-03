/** Lógica del layout de autenticación que envuelve vistas públicas con el pie de página. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import AppFooter from "../components/common/footer/AppFooter.vue";
import { aboutService } from "../services/about.service.ts";

/** Define la lógica y propiedades del componente `AuthLayout`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del layout `AuthLayout`.
 */
export const AuthLayoutLogic = defineComponent({
  name: "AuthLayout",
  components: {
    AppFooter,
  },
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
});
