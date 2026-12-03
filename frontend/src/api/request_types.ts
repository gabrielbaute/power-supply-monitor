/** Tipos de opciones para las peticiones HTTP de la capa API. */

/** Verbos HTTP admitidos por el cliente de la API. */
export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

/** Configuración completa de una petición hacia la API. */
export interface ApiRequestOptions {
  method?: HttpMethod;
  params?: Record<string, string | number | boolean | undefined | null>;
  body?: BodyInit | Record<string, unknown> | null;
  headers?: Record<string, string>;
  requiresAuth?: boolean;
}

/** Opciones de petición sin el verbo HTTP para los métodos abreviados. */
export type MethodRequestOptions = Omit<ApiRequestOptions, "method">;
