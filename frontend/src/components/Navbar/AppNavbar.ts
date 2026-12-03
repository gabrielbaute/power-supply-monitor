/** Lógica del componente de barra de navegación superior para Power Supply Monitor. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";

/** Define la lógica y propiedades del componente `AppNavbar`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del componente `AppNavbar`.
 */
export const AppNavbarLogic = defineComponent({
  name: "AppNavbar",
  props: {
    title: {
      type: String,
      default: "Power Supply Monitor",
    },
    username: {
      type: String,
      default: "",
    },
  },
  emits: ["toggle-sidebar", "logout"],
  methods: {
    /** Emite el evento para alternar la visibilidad de la barra lateral.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     void: Emite `toggle-sidebar`.
     */
    onToggleSidebar(): void {
      this.$emit("toggle-sidebar");
    },

    /** Emite el evento para cerrar la sesión activa del usuario.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     void: Emite `logout`.
     */
    onLogout(): void {
      this.$emit("logout");
    },
  },
});
