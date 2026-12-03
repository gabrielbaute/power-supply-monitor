/** Constructor de URL, cabeceras y cuerpo serializado para peticiones HTTP. */

import type { ApiEnvConfig } from "./env.ts";
import type { TokenStore } from "./token.ts";

/** Prepara los elementos de una petición `fetch` a partir de la configuración del cliente. */
export class RequestBuilder {
  private readonly env: ApiEnvConfig;
  private readonly tokens: TokenStore;

  /** Inicializa el constructor con el entorno y el almacén de tokens.
   *
   * Args:
   *     env (ApiEnvConfig): Configuración con la URL base de la API.
   *     tokens (TokenStore): Almacén del token de autenticación actual.
   *
   * Returns:
   *     void: Asigna las dependencias internas.
   */
  constructor(env: ApiEnvConfig, tokens: TokenStore) {
    this.env = env;
    this.tokens = tokens;
  }

  /** Construye la URL completa agregando los query params definidos.
   *
   * Args:
   *     path (string): Ruta del endpoint.
   *     params (Record<string, string | number | boolean | undefined | null> | undefined): Parámetros de consulta.
   *
   * Returns:
   *     string: URL final lista para `fetch`.
   */
  public buildUrl(
    path: string,
    params?: Record<string, string | number | boolean | undefined | null>,
  ): string {
    const normalizedPath: string = path.startsWith("/") ? path : `/${path}`;
    const url = new URL(`${this.env.baseUrl}${normalizedPath}`);

    if (params) {
      for (const [key, value] of Object.entries(params)) {
        if (value !== undefined && value !== null) {
          url.searchParams.set(key, String(value));
        }
      }
    }

    return url.toString();
  }

  /** Construye las cabeceras HTTP aplicando `Accept`, `Content-Type` y `Authorization`.
   *
   * Args:
   *     body (BodyInit | Record<string, unknown> | null | undefined): Cuerpo de la petición.
   *     customHeaders (Record<string, string> | undefined): Cabeceras adicionales.
   *     requiresAuth (boolean): Indica si se adjunta la cabecera de autorización.
   *
   * Returns:
   *     Headers: Cabeceras configuradas para la petición.
   */
  public buildHeaders(
    body: BodyInit | Record<string, unknown> | null | undefined,
    customHeaders?: Record<string, string>,
    requiresAuth = true,
  ): Headers {
    const headers = new Headers(customHeaders);

    if (!headers.has("Accept")) {
      headers.set("Accept", "application/json");
    }

    const isFormData: boolean = typeof FormData !== "undefined" && body instanceof FormData;
    const isUrlSearchParams: boolean =
      typeof URLSearchParams !== "undefined" && body instanceof URLSearchParams;

    if (
      body !== undefined &&
      body !== null &&
      typeof body === "object" &&
      !isFormData &&
      !isUrlSearchParams &&
      !headers.has("Content-Type")
    ) {
      headers.set("Content-Type", "application/json");
    }

    if (requiresAuth && !headers.has("Authorization")) {
      const authHeader: string | null = this.tokens.getAuthorizationHeader();
      if (authHeader) {
        headers.set("Authorization", authHeader);
      }
    }

    return headers;
  }

  /** Serializa el cuerpo de la petición a un formato compatible con `fetch`.
   *
   * Args:
   *     body (BodyInit | Record<string, unknown> | null | undefined): Cuerpo original.
   *
   * Returns:
   *     BodyInit | undefined: Cuerpo listo para enviar.
   */
  public serializeBody(
    body: BodyInit | Record<string, unknown> | null | undefined,
  ): BodyInit | undefined {
    if (body === undefined || body === null) {
      return undefined;
    }
    if (
      typeof body === "string" ||
      (typeof FormData !== "undefined" && body instanceof FormData) ||
      (typeof URLSearchParams !== "undefined" && body instanceof URLSearchParams) ||
      (typeof Blob !== "undefined" && body instanceof Blob)
    ) {
      return body;
    }
    return JSON.stringify(body);
  }
}
