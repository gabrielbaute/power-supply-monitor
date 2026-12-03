/** Lógica del componente de navegación lateral para Power Supply Monitor. */

import { defineComponent, type PropType } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";

/** Elemento de navegación mostrado dentro de la barra lateral. */
export interface SidebarNavItem {
  id: string;
  label: string;
  route: string;
}

/** Define la lógica del componente `AppSidebar`.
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
      default: "events",
    },
    items: {
      type: Array as PropType<SidebarNavItem[]>,
      default: (): SidebarNavItem[] => [
        { id: "events", label: "Eventos eléctricos", route: "/events" },
        { id: "profile", label: "Perfil de usuario", route: "/profile" },
      ],
    },
  },
  emits: ["select-item"],
  methods: {
    /** Emite la selección de un elemento de navegación lateral.
     *
     * Args:
     *     item (SidebarNavItem): Opción de menú seleccionada por el usuario.
     *
     * Returns:
     *     void: Emite `select-item` con el ítem elegido.
     */
    onSelect(item: SidebarNavItem): void {
      this.$emit("select-item", item);
    },
  },
});
