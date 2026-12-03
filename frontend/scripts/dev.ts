/** Servidor HTTP de desarrollo para Ende que sirve archivos de `frontend/` y transforma `.vue` al vuelo. */

import { VueSfcTransformer } from "./vue_compiler.ts";

/** Configuración del servidor de desarrollo local. */
interface DevServerConfig {
  port: number;
  hostname: string;
  rootDir: string;
}

/** Sirve el directorio `frontend/` compilando `.vue` a módulos ES sobre la marcha. */
export class FrontendDevServer {
  private readonly config: DevServerConfig;
  private readonly transformer: VueSfcTransformer;

  /** Inicializa el servidor de desarrollo con puerto, host y directorio raíz.
   *
   * Args:
   *     config (DevServerConfig): Parámetros de escucha del servidor de desarrollo.
   *
   * Returns:
   *     void: Asigna la configuración y el transformador SFC de Vue.
   */
  constructor(config: DevServerConfig) {
    this.config = config;
    this.transformer = new VueSfcTransformer();
  }

  /** Determina el tipo MIME según la extensión del archivo solicitado.
   *
   * Args:
   *     filePath (string): Ruta del archivo en disco.
   *
   * Returns:
   *     string: Cabecera `Content-Type` apropiada para el navegador.
   */
  private getContentType(filePath: string): string {
    if (filePath.endsWith(".html")) return "text/html; charset=utf-8";
    if (filePath.endsWith(".css")) return "text/css; charset=utf-8";
    if (filePath.endsWith(".ts") || filePath.endsWith(".vue") || filePath.endsWith(".js")) {
      return "application/javascript; charset=utf-8";
    }
    if (filePath.endsWith(".json")) return "application/json; charset=utf-8";
    if (filePath.endsWith(".svg")) return "image/svg+xml";
    if (filePath.endsWith(".png")) return "image/png";
    return "application/octet-stream";
  }

  /** Resuelve la ruta solicitada dentro de `rootDir` evitando traversal de directorios.
   *
   * Args:
   *     pathname (string): Ruta URL solicitada por el cliente.
   *
   * Returns:
   *     string | null: Ruta absoluta segura en disco o `null` si escapa del raíz.
   */
  private resolveSafePath(pathname: string): string | null {
    const cleanPath: string = pathname === "/" ? "/index.html" : pathname;
    const normalized: string = cleanPath.replace(/^\/+/, "");
    const baseUrl = new URL(`${this.config.rootDir.replace(/\/+$/, "")}/`);
    const targetUrl = new URL(normalized, baseUrl);

    if (!targetUrl.href.startsWith(baseUrl.href)) {
      return null;
    }
    return targetUrl.pathname;
  }

  /** Maneja cada petición HTTP sirviendo archivos estáticos o transformando `.vue`.
   *
   * Args:
   *     req (Request): Petición HTTP entrante.
   *
   * Returns:
   *     Promise<Response>: Respuesta HTTP con el recurso o código de estado correspondiente.
   */
  private async handleRequest(req: Request): Promise<Response> {
    const url = new URL(req.url);
    const filePath: string | null = this.resolveSafePath(url.pathname);

    if (!filePath) {
      return new Response("Forbidden", { status: 403 });
    }

    try {
      if (filePath.endsWith(".vue")) {
        const source: string = await Deno.readTextFile(filePath);
        const compiled: string = this.transformer.transform(source, filePath);
        return new Response(compiled, {
          status: 200,
          headers: { "Content-Type": "application/javascript; charset=utf-8" },
        });
      }

      const content: Uint8Array = await Deno.readFile(filePath);
      return new Response(content, {
        status: 200,
        headers: { "Content-Type": this.getContentType(filePath) },
      });
    } catch (error: unknown) {
      if (error instanceof Deno.errors.NotFound) {
        return new Response("Not Found", { status: 404 });
      }
      const message: string = error instanceof Error ? error.message : "Error interno en dev server";
      return new Response(message, { status: 500 });
    }
  }

  /** Inicia el servidor HTTP de desarrollo.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     void: Registra el listener HTTP en el puerto configurado.
   */
  public start(): void {
    const server = Deno.serve(
      { port: this.config.port, hostname: this.config.hostname },
      (req: Request) => this.handleRequest(req),
    );
    void server.finished;
  }
}

if (import.meta.main) {
  const portValue = Number(Deno.env.get("DEV_PORT") ?? "5173");
  const rootUrl = new URL("../", import.meta.url).href;
  const devServer = new FrontendDevServer({
    port: Number.isFinite(portValue) && portValue > 0 ? portValue : 5173,
    hostname: "0.0.0.0",
    rootDir: rootUrl,
  });
  devServer.start();
}
