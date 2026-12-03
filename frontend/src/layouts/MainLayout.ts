/** Lógica del layout principal autenticado con barra superior, menú lateral y pie de página. */

import { defineComponent, type PropType } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import AppFooter from "../components/common/footer/AppFooter.vue";
import AppNavbar from "../components/common/navbar/AppNavbar.vue";
import { type SidebarNavItem } from "../components/common/sidebar/AppSidebar.ts";
import AppSidebarView from "../components/common/sidebar/AppSidebar.vue";
import { APP_ROUTES } from "../router/index.ts";
import { aboutService } from "../services/about.service.ts";

/** Estado interno del layout principal de la aplicación. */
interface MainLayoutState {
  isSidebarOpen: boolean;
}

/** Construye los ítems de navegación a partir de las rutas protegidas con `navId`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     SidebarNavItem[]: Lista de rutas navegables para el menú lateral.
 */
function buildLayoutNavItems(): SidebarNavItem[] {
  return APP_ROUTES
    .filter((route) => route.requiresAuth && route.navId)
    .map((route) => ({
      id: route.navId as string,
      label: route.title,
      route: route.path,
    }));
}

/** Define la lógica, estado y eventos del componente `MainLayout`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del layout `MainLayout`.
 */
export const MainLayoutLogic = defineComponent({
  name: "MainLayout",
  components: {
    AppNavbar,
    AppSidebar: AppSidebarView,
    AppFooter,
  },
  props: {
    pageTitle: {
      type: String,
      default: "Power Supply Monitor",
    },
    username: {
      type: String,
      default: "",
    },
    activeNavId: {
      type: String,
      default: "events",
    },
    navItems: {
      type: Array as PropType<SidebarNavItem[]>,
      default: (): SidebarNavItem[] => buildLayoutNavItems(),
    },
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
  emits: ["navigate", "logout"],
  data(): MainLayoutState {
    return {
      isSidebarOpen: true,
    };
  },
  methods: {
    /** Alterna la visibilidad de la barra lateral de navegación.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     void: Invierte el estado booleano `isSidebarOpen`.
     */
    toggleSidebar(): void {
      this.isSidebarOpen = !this.isSidebarOpen;
    },

    /** Reenvía hacia el componente padre la selección de una opción de navegación.
     *
     * Args:
     *     item (SidebarNavItem): Ítem de navegación elegido en el menú lateral.
     *
     * Returns:
     *     void: Emite el evento `navigate` con el ítem seleccionado.
     */
    handleSelectNavItem(item: SidebarNavItem): void {
      this.$emit("navigate", item);
    },

    /** Reenvía hacia el componente padre la solicitud de cierre de sesión.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     void: Emite el evento `logout`.
     */
    handleLogout(): void {
      this.$emit("logout");
    },
  },
});
