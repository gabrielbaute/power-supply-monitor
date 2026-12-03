/** Servicio de metadatos de salud y versión del servidor contra la API. */

import { apiClient, type ApiClient } from "../api/client.ts";

/** Estructura de respuesta devuelta por `/api/v1/health`. */
export interface HealthStatusResponse {
  status: string;
  timestamp: string;
  app_name: string;
  app_version: string;
}

/** Gestiona la consulta de estado y versión del backend junto con la versión del frontend. */
export class AboutService {
  private readonly client: ApiClient;
  public readonly frontendVersion: string;

  /** Inicializa el servicio de metadatos con el cliente HTTP y la versión del frontend.
   *
   * Args:
   *     client (ApiClient): Cliente HTTP utilizado para consultar `/api/v1/health`.
   *     frontendVersion (string | undefined): Versión explícita opcional del frontend.
   *
   * Returns:
   *     void: Asigna el cliente HTTP y resuelve la versión del frontend.
   */
  constructor(client: ApiClient = apiClient, frontendVersion?: string) {
    this.client = client;
    this.frontendVersion = frontendVersion ?? this.readInjectedFrontendVersion();
  }

  /** Obtiene la versión del frontend inyectada durante el build desde `ende.json`.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     string: Versión del frontend o `"0.1.0"` por defecto.
   */
  private readInjectedFrontendVersion(): string {
    const scope = globalThis as { __FRONTEND_VERSION__?: string };
    if (typeof scope.__FRONTEND_VERSION__ === "string" && scope.__FRONTEND_VERSION__.trim() !== "") {
      return scope.__FRONTEND_VERSION__.trim();
    }
    return "0.1.0";
  }

  /** Consulta `/api/v1/health` para obtener el estado y la versión activa del servidor.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     Promise<HealthStatusResponse>: Respuesta de salud con `app_name` y `app_version`.
   */
  public getHealth(): Promise<HealthStatusResponse> {
    return this.client.get<HealthStatusResponse>("/api/v1/health", {
      requiresAuth: false,
    });
  }
}

/** Instancia compartida del servicio de información del sistema. */
export const aboutService = new AboutService();
