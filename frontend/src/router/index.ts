/** Enrutador cliente orientado a objetos para Power Supply Monitor. */

import { reactive } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import { apiClient, type ApiClient } from "../api/client.ts";
import LoginView from "../views/auth/LoginView.vue";
import PasswordRecoveryView from "../views/auth/PasswordRecoveryView.vue";
import RegisterView from "../views/auth/RegisterView.vue";
import EventsView from "../views/events/EventsView.vue";
import EventHistoryView from "../views/events/EventHistoryView.vue";
import ProfileView from "../views/profile/ProfileView.vue";

/** Tipo de layout asociado a una ruta de la aplicación. */
export type RouteLayoutType = "auth" | "main";

/** Definición de una ruta registrada en la aplicación. */
export interface AppRouteDefinition {
  path: string;
  name: string;
  title: string;
  navId?: string;
  layout: RouteLayoutType;
  requiresAuth: boolean;
  component: unknown;
}

/** Estado reactivo interno del enrutador. */
interface RouterReactiveState {
  currentPath: string;
}

/** Gestiona las rutas, el historial del navegador y las guardias de autenticación. */
export class AppRouter {
  private readonly routes: AppRouteDefinition[];
  private readonly client: ApiClient;
  private readonly state: RouterReactiveState;
  private readonly fallbackAuthPath = "/login";
  private readonly fallbackMainPath = "/events";

  /** Inicializa el enrutador con las rutas de la aplicación y el cliente de sesión.
   *
   * Args:
   *     routes (AppRouteDefinition[]): Lista de rutas disponibles.
   *     client (ApiClient): Cliente HTTP para verificar el token de sesión activo.
   *
   * Returns:
   *     void: Configura el estado reactivo y escucha `popstate` del navegador.
   */
  constructor(routes: AppRouteDefinition[], client: ApiClient = apiClient) {
    this.routes = routes;
    this.client = client;
    this.state = reactive<RouterReactiveState>({
      currentPath: this.resolveInitialPath(),
    });

    if (typeof window !== "undefined") {
      window.addEventListener("popstate", () => {
        this.syncWithBrowserLocation();
      });
    }
  }

  /** Obtiene la ruta actual normalizada desde `window.location.pathname`.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     string: Ruta normalizada sin barra final (excepto `"/"`).
   */
  private resolveInitialPath(): string {
    if (typeof window === "undefined") {
      return this.fallbackAuthPath;
    }
    return this.normalizePath(window.location.pathname);
  }

  /** Normaliza una ruta eliminando barras finales redundantes.
   *
   * Args:
   *     path (string): Ruta de entrada.
   *
   * Returns:
   *     string: Ruta limpia iniciando con `/`.
   */
  private normalizePath(path: string): string {
    const clean: string = path.split("?")[0].trim();
    if (!clean || clean === "/") {
      return "/";
    }
    return clean.replace(/\/+$/, "");
  }

  /** Indica si existe un token de acceso válido almacenado en memoria.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     boolean: `true` si el usuario tiene sesión activa.
   */
  public isAuthenticated(): boolean {
    return Boolean(this.client.tokens.get()?.access_token);
  }

  /** Resuelve la definición de ruta aplicable según la ruta solicitada y la sesión.
   *
   * Args:
   *     targetPath (string): Ruta solicitada.
   *
   * Returns:
   *     AppRouteDefinition: Definición de ruta final tras aplicar guardias.
   */
  public resolveRoute(targetPath: string = this.state.currentPath): AppRouteDefinition {
    const normalized: string = this.normalizePath(targetPath);
    const matched: AppRouteDefinition | undefined =
      this.routes.find((route) => route.path === normalized) ??
      this.routes.find((route) => route.path === this.fallbackAuthPath);

    const candidate: AppRouteDefinition = matched ?? this.routes[0];

    if (candidate.requiresAuth && !this.isAuthenticated()) {
      return (
        this.routes.find((route) => route.path === this.fallbackAuthPath) ?? candidate
      );
    }

    if (!candidate.requiresAuth && this.isAuthenticated() && candidate.path === this.fallbackAuthPath) {
      return (
        this.routes.find((route) => route.path === this.fallbackMainPath) ?? candidate
      );
    }

    return candidate;
  }

  /** Sincroniza el estado reactivo del router con la URL actual del navegador.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     void: Actualiza `state.currentPath` aplicando guardias.
   */
  private syncWithBrowserLocation(): void {
    const browserPath: string = this.resolveInitialPath();
    const resolved: AppRouteDefinition = this.resolveRoute(browserPath);
    if (resolved.path !== browserPath && typeof window !== "undefined") {
      window.history.replaceState({}, "", resolved.path);
    }
    this.state.currentPath = resolved.path;
  }

  /** Navega hacia una ruta específica actualizando el historial del navegador.
   *
   * Args:
   *     path (string): Ruta destino (por ejemplo `"/events"` o `"/profile"`).
   *
   * Returns:
   *     void: Actualiza `window.history` y `state.currentPath`.
   */
  public navigate(path: string): void {
    const resolved: AppRouteDefinition = this.resolveRoute(path);
    if (typeof window !== "undefined" && window.location.pathname !== resolved.path) {
      window.history.pushState({}, "", resolved.path);
    }
    this.state.currentPath = resolved.path;
  }

  /** Obtiene la ruta activa actual.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     string: Ruta activa actual.
   */
  public get currentPath(): string {
    return this.state.currentPath;
  }

  /** Obtiene la definición completa de la ruta activa tras evaluar guardias.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     AppRouteDefinition: Ruta activa resuelta.
   */
  public get activeRoute(): AppRouteDefinition {
    return this.resolveRoute(this.state.currentPath);
  }
}

/** Catálogo de rutas de la aplicación Power Supply Monitor. */
export const APP_ROUTES: AppRouteDefinition[] = [
  {
    path: "/login",
    name: "login",
    title: "Iniciar sesión",
    layout: "auth",
    requiresAuth: false,
    component: LoginView,
  },
  {
    path: "/register",
    name: "register",
    title: "Crear cuenta",
    layout: "auth",
    requiresAuth: false,
    component: RegisterView,
  },
  {
    path: "/password-recovery",
    name: "password-recovery",
    title: "Recuperar contraseña",
    layout: "auth",
    requiresAuth: false,
    component: PasswordRecoveryView,
  },
  {
    path: "/events",
    name: "events",
    title: "Eventos eléctricos",
    navId: "events",
    layout: "main",
    requiresAuth: true,
    component: EventsView,
  },
  {
    path: "/profile",
    name: "profile",
    title: "Perfil de usuario",
    navId: "profile",
    layout: "main",
    requiresAuth: true,
    component: ProfileView,
  },
  {
    path: "/history",
    name: "history",
    title: "Histórico de eventos",
    navId: "history",
    layout: "main",
    requiresAuth: true,
    component: EventHistoryView
  }
];

/** Instancia compartida del enrutador de la aplicación. */
export const appRouter = new AppRouter(APP_ROUTES);
