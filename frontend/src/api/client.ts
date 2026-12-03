/** Cliente HTTP principal de la capa API de Power Supply Monitor. */

import { ApiEnvConfig } from "./env.ts";
import { RequestBuilder } from "./request_builder.ts";
import type { ApiRequestOptions, MethodRequestOptions } from "./request_types.ts";
import { ResponseHandler } from "./response_parser.ts";
import { TokenStore } from "./token.ts";

/** Cliente HTTP orientado a objetos que orquesta peticiones hacia `/api/v1`. */
export class ApiClient {
  public readonly env: ApiEnvConfig;
  public readonly tokens: TokenStore;
  private readonly builder: RequestBuilder;
  private readonly responses: ResponseHandler;

  /** Inicializa el cliente con sus módulos de entorno, token, petición y respuesta.
   *
   * Args:
   *     baseUrl (string | undefined): URL base explícita opcional.
   *
   * Returns:
   *     void: Configura las instancias internas del cliente.
   */
  constructor(baseUrl?: string) {
    this.env = new ApiEnvConfig(baseUrl);
    this.tokens = new TokenStore();
    this.builder = new RequestBuilder(this.env, this.tokens);
    this.responses = new ResponseHandler();
  }

  /** Ejecuta una petición HTTP genérica y retorna la respuesta tipada.
   *
   * Args:
   *     path (string): Ruta relativa del endpoint.
   *     options (ApiRequestOptions): Método, parámetros, cuerpo y cabeceras.
   *
   * Returns:
   *     Promise<TResponse>: Respuesta JSON tipada.
   *
   * Raises:
   *     ApiClientError: Si la respuesta HTTP indica error.
   */
  public async request<TResponse>(
    path: string,
    options: ApiRequestOptions = {},
  ): Promise<TResponse> {
    const {
      method = "GET",
      params,
      body,
      headers,
      requiresAuth = true,
    } = options;

    const url: string = this.builder.buildUrl(path, params);
    const requestHeaders: Headers = this.builder.buildHeaders(body, headers, requiresAuth);
    const serializedBody: BodyInit | undefined = this.builder.serializeBody(body);

    const response: Response = await fetch(url, {
      method,
      headers: requestHeaders,
      body: serializedBody,
    });

    return this.responses.parse<TResponse>(response);
  }

  /** Ejecuta una petición `GET`.
   *
   * Args:
   *     path (string): Ruta relativa del endpoint.
   *     options (MethodRequestOptions): Parámetros y cabeceras opcionales.
   *
   * Returns:
   *     Promise<TResponse>: Respuesta JSON tipada.
   */
  public get<TResponse>(path: string, options: MethodRequestOptions = {}): Promise<TResponse> {
    return this.request<TResponse>(path, { ...options, method: "GET" });
  }

  /** Ejecuta una petición `POST`.
   *
   * Args:
   *     path (string): Ruta relativa del endpoint.
   *     options (MethodRequestOptions): Cuerpo, parámetros y cabeceras opcionales.
   *
   * Returns:
   *     Promise<TResponse>: Respuesta JSON tipada.
   */
  public post<TResponse>(path: string, options: MethodRequestOptions = {}): Promise<TResponse> {
    return this.request<TResponse>(path, { ...options, method: "POST" });
  }

  /** Ejecuta una petición `PATCH`.
   *
   * Args:
   *     path (string): Ruta relativa del endpoint.
   *     options (MethodRequestOptions): Cuerpo parcial, parámetros y cabeceras opcionales.
   *
   * Returns:
   *     Promise<TResponse>: Respuesta JSON tipada.
   */
  public patch<TResponse>(path: string, options: MethodRequestOptions = {}): Promise<TResponse> {
    return this.request<TResponse>(path, { ...options, method: "PATCH" });
  }

  /** Ejecuta una petición `PUT`.
   *
   * Args:
   *     path (string): Ruta relativa del endpoint.
   *     options (MethodRequestOptions): Cuerpo, parámetros y cabeceras opcionales.
   *
   * Returns:
   *     Promise<TResponse>: Respuesta JSON tipada.
   */
  public put<TResponse>(path: string, options: MethodRequestOptions = {}): Promise<TResponse> {
    return this.request<TResponse>(path, { ...options, method: "PUT" });
  }

  /** Ejecuta una petición `DELETE`.
   *
   * Args:
   *     path (string): Ruta relativa del endpoint.
   *     options (MethodRequestOptions): Parámetros y cabeceras opcionales.
   *
   * Returns:
   *     Promise<TResponse>: Respuesta JSON tipada.
   */
  public delete<TResponse>(path: string, options: MethodRequestOptions = {}): Promise<TResponse> {
    return this.request<TResponse>(path, { ...options, method: "DELETE" });
  }
}

/** Instancia compartida del cliente HTTP para toda la aplicación. */
export const apiClient = new ApiClient();
