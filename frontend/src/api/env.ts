/** Resolución de la URL base de la API para desarrollo con Ende y producción servida por FastAPI. */

/** Gestiona y normaliza la URL base de la API. */
export class ApiEnvConfig {
  public readonly baseUrl: string;

  /** Inicializa la URL base desde el entorno de Ende, el origen actual o el respaldo local.
   *
   * Args:
   *     explicitUrl (string | undefined): URL base explícita opcional.
   *
   * Returns:
   *     void: Asigna `baseUrl` sin barras finales.
   */
  constructor(explicitUrl?: string) {
    const rawUrl: string =
      explicitUrl ??
      this.readEnvUrl() ??
      this.readBrowserOrigin() ??
      "http://localhost:8095";

    this.baseUrl = rawUrl.trim().replace(/\/+$/, "");
  }

  /** Lee `URL_BASE` inyectada por Ende desde `frontend/.env`.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     string | undefined: URL configurada en `.env` o `undefined`.
   */
  private readEnvUrl(): string | undefined {
    const scope = globalThis as {
      __API_BASE_URL__?: string;
      Deno?: { env?: { get?: (name: string) => string | undefined } };
    };

    if (typeof scope.__API_BASE_URL__ === "string" && scope.__API_BASE_URL__.trim() !== "") {
      return scope.__API_BASE_URL__;
    }
    return scope.Deno?.env?.get?.("URL_BASE");
  }

  /** Obtiene el origen HTTP actual cuando la SPA ya está servida estáticamente desde FastAPI (`app/ui/`).
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     string | undefined: Origen del navegador (protocolo + host + puerto) o `undefined`.
   */
  private readBrowserOrigin(): string | undefined {
    if (typeof window !== "undefined" && window.location?.origin) {
      return window.location.origin;
    }
    return undefined;
  }
}
