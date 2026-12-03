/** Lógica del componente de navegación lateral integrada con el router. */

import { defineComponent, type PropType } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import { APP_ROUTES, appRouter } from "../../../router/index.ts";

/** Elemento de navegación mostrado dentro de la barra lateral. */
export interface SidebarNavItem {
  id: string;
  label: string;
  route: string;
}

/** Construye los ítems de navegación a partir de las rutas protegidas registradas.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     SidebarNavItem[]: Lista de módulos navegables desde la barra lateral.
 */
function buildDefaultNavItems(): SidebarNavItem[] {
  return APP_ROUTES
    .filter((route) => route.requiresAuth && route.navId)
    .map((route) => ({
      id: route.navId as string,
      label: route.title,
      route: route.path,
    }));
}

/** Define la lógica del componente `AppSidebar` vinculada a `appRouter`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del componente `AppSidebar`.
 */
export const AppSidebarLogic = defineComponent({
  name: "AppSidebar",
  props: {
    open: {
      type: Boolean,
      default: true,
    },
    activeId: {
      type: String,
      default: "",
    },
    items: {
      type: Array as PropType<SidebarNavItem[]>,
      default: (): SidebarNavItem[] => buildDefaultNavItems(),
    },
  },
  emits: ["select-item"],
  computed: {
    /** Determina el identificador activo a partir de la ruta actual del router o la prop.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     string: Identificador del ítem activo.
     */
    resolvedActiveId(): string {
      return appRouter.activeRoute.navId ?? this.activeId;
    },
  },
  methods: {
    /** Navega hacia la ruta del ítem seleccionado mediante `appRouter` y emite el evento.
     *
     * Args:
     *     item (SidebarNavItem): Opción de menú seleccionada por el usuario.
     *
     * Returns:
     *     void: Ejecuta `appRouter.navigate(item.route)` y emite `select-item`.
     */
    onSelect(item: SidebarNavItem): void {
      appRouter.navigate(item.route);
      this.$emit("select-item", item);
    },
  },
});
