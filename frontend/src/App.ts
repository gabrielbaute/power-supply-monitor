/** Lógica del componente raíz `App` que integra router, layouts, versión del servidor y vistas. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import { apiClient } from "./api/client.ts";
import type { UserResponse } from "./api/schemas.ts";
import AuthLayout from "./layouts/AuthLayout.vue";
import MainLayout from "./layouts/MainLayout.vue";
import { appRouter, type AppRouteDefinition } from "./router/index.ts";
import { userService } from "./services/user.service.ts";
import LoginView from "./views/auth/LoginView.vue";
import PasswordRecoveryView from "./views/auth/PasswordRecoveryView.vue";
import RegisterView from "./views/auth/RegisterView.vue";
import EventsView from "./views/events/EventsView.vue";
import ProfileView from "./views/profile/ProfileView.vue";

/** Respuesta esperada al consultar la versión del servidor desde la API. */
interface ServerVersionResponse {
  version?: string;
  app_version?: string;
}

/** Estado interno del componente raíz `App`. */
interface AppComponentState {
  serverVersion: string;
  isLoadingVersion: boolean;
  currentUsername: string;
}

/** Define la orquestación global de layouts, rutas y metadatos del servidor en `App`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del componente raíz `App`.
 */
export const AppLogic = defineComponent({
  name: "App",
  components: {
    AuthLayout,
    MainLayout,
    LoginView,
    RegisterView,
    PasswordRecoveryView,
    EventsView,
    ProfileView,
  },
  data(): AppComponentState {
    return {
      serverVersion: "",
      isLoadingVersion: false,
      currentUsername: "",
    };
  },
  computed: {
    /** Obtiene la ruta activa resuelta por el enrutador.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     AppRouteDefinition: Definición de la ruta actual.
     */
    activeRoute(): AppRouteDefinition {
      return appRouter.activeRoute;
    },

    /** Selecciona el layout correspondiente a la ruta activa.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     "auth" | "main": Layout que envuelve la vista actual.
     */
    activeLayout(): "auth" | "main" {
      return this.activeRoute.layout;
    },
  },
  mounted(): void {
    void this.fetchServerVersion();
    if (appRouter.isAuthenticated()) {
      void this.syncAuthenticatedUser();
    }
  },
  methods: {
    /** Consulta la versión publicada por el backend para mostrarla en el pie de página.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     Promise<void>: Actualiza `serverVersion` o la deja vacía si falla.
     */
    async fetchServerVersion(): Promise<void> {
      this.isLoadingVersion = true;
      try {
        const res = await apiClient.get<ServerVersionResponse>("/api/v1/version", {
          requiresAuth: false,
        });
        this.serverVersion = (res.version ?? res.app_version ?? "").trim();
      } catch {
        this.serverVersion = "";
      } finally {
        this.isLoadingVersion = false;
      }
    },

    /** Sincroniza el nombre de usuario del perfil autenticado para la barra superior.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     Promise<void>: Actualiza `currentUsername` desde `/api/v1/users/me`.
     */
    async syncAuthenticatedUser(): Promise<void> {
      try {
        const profile: UserResponse = await userService.getProfile();
        this.currentUsername = profile.username;
      } catch {
        this.currentUsername = "";
      }
    },

    /** Gestiona el inicio de sesión exitoso y navega a `/events`.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     Promise<void>: Carga el perfil autenticado y redirige a `/events`.
     */
    async handleLoginSuccess(): Promise<void> {
      await this.syncAuthenticatedUser();
      appRouter.navigate("/events");
    },

    /** Limpia los datos de sesión mostrados al cerrar sesión.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     void: Restablece `currentUsername`.
     */
    handleLogout(): void {
      this.currentUsername = "";
    },

    /** Actualiza el nombre de usuario mostrado en el navbar cuando cambia el perfil.
     *
     * Args:
     *     user (UserResponse): Perfil actualizado del usuario.
     *
     * Returns:
     *     void: Sincroniza `currentUsername`.
     */
    handleProfileUpdated(user: UserResponse): void {
      this.currentUsername = user.username;
    },

    /** Navega hacia una ruta registrada de la aplicación.
     *
     * Args:
     *     path (string): Ruta destino.
     *
     * Returns:
     *     void: Invoca `appRouter.navigate(path)`.
     */
    navigateTo(path: string): void {
      appRouter.navigate(path);
    },
  },
});
