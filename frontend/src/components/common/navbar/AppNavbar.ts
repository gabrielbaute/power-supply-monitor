/** Lógica del componente de barra de navegación superior integrada con el router y authService. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import { appRouter } from "../../../router/index.ts";
import { authService } from "../../../services/auth.service.ts";

/** Define la lógica del componente `AppNavbar` conectada a `appRouter` y `authService`.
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
      default: "",
    },
    username: {
      type: String,
      default: "",
    },
  },
  emits: ["toggle-sidebar", "logout"],
  computed: {
    /** Resuelve el título mostrado tomando la prop o el título de la ruta activa.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     string: Título actual de la sección.
     */
    resolvedTitle(): string {
      return this.title || appRouter.activeRoute.title || "Power Supply Monitor";
    },
  },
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

    /** Cierra la sesión actual, redirige a `/login` mediante el router y notifica al padre.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     void: Limpia el token y navega a `/login`.
     */
    onLogout(): void {
      authService.logout();
      appRouter.navigate("/login");
      this.$emit("logout");
    },
  },
});
