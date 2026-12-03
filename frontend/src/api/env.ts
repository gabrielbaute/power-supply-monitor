/** Resolución de la URL base de la API para la capa cliente. */

/** Almacena y normaliza la URL base de la API. */
export class ApiEnvConfig {
  public readonly baseUrl: string;

  /** Inicializa la URL base desde una variable de entorno o por defecto.
   *
   * Args:
   *     explicitUrl (string | undefined): URL base explícita opcional.
   *
   * Returns:
   *     void: Asigna `baseUrl` sin barras finales.
   */
  constructor(explicitUrl?: string) {
    const rawUrl: string = explicitUrl ?? this.readEnvUrl() ?? "http://localhost:8095";
    this.baseUrl = rawUrl.trim().replace(/\/+$/, "");
  }

  /** Lee la variable de entorno `URL_BASE` si está disponible en el entorno.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     string | undefined: Valor de `URL_BASE` o `undefined`.
   */
  private readEnvUrl(): string | undefined {
    const scope = globalThis as {
      Deno?: { env?: { get?: (name: string) => string | undefined } };
    };
    return scope.Deno?.env?.get?.("URL_BASE");
  }
}
