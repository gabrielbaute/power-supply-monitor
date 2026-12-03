/** Resolución de la URL base de la API para desarrollo con Ende y producción servida por FastAPI. */

/** Gestiona y normaliza la URL base de la API. */
export class ApiEnvConfig {
  public readonly baseUrl: string;

  /** Inicializa la URL base desde el entorno inyectado, el origen actual o el respaldo local.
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

  /** Lee `URL_BASE` inyectada por esbuild o disponible en el entorno Deno.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     string | undefined: URL configurada en `.env` o `undefined`.
   */
  private readEnvUrl(): string | undefined {
    const injectedUrl: unknown = (globalThis as { __API_BASE_URL__?: unknown }).__API_BASE_URL__;
    if (typeof injectedUrl === "string" && injectedUrl.trim() !== "") {
      return injectedUrl;
    }

    const denoEnv = (
      globalThis as { Deno?: { env?: { get?: (name: string) => string | undefined } } }
    ).Deno?.env;
    return denoEnv?.get?.("URL_BASE");
  }

  /** Obtiene el origen HTTP actual cuando la SPA ya está servida estáticamente desde FastAPI.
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
