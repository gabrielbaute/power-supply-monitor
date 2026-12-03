/** Servidor de desarrollo para Ende que compila con `FrontendBuilder` y sirve `./dist/`. */

import { FrontendBuilder } from "./build.ts";

/** Configuración del servidor HTTP de desarrollo. */
interface DevServerConfig {
  port: number;
  hostname: string;
  distUrl: string;
}

/** Orquesta la compilación inicial hacia `./dist/` y sirve los archivos estáticos resultantes. */
export class FrontendDevServer {
  private readonly config: DevServerConfig;
  private readonly builder: FrontendBuilder;

  /** Inicializa el servidor de desarrollo con su configuración y el constructor de frontend.
   *
   * Args:
   *     config (DevServerConfig): Puerto, host y URL base de `./dist/`.
   *
   * Returns:
   *     void: Asigna la configuración y crea la instancia de `FrontendBuilder`.
   */
  constructor(config: DevServerConfig) {
    this.config = config;
    this.builder = new FrontendBuilder();
  }

  /** Determina la cabecera `Content-Type` a partir de la extensión del archivo.
   *
   * Args:
   *     fileUrl (URL): URL `file://` del archivo dentro de `./dist/`.
   *
   * Returns:
   *     string: Tipo MIME correspondiente.
   */
  private getContentType(fileUrl: URL): string {
    const pathname: string = fileUrl.pathname.toLowerCase();
    if (pathname.endsWith(".html")) return "text/html; charset=utf-8";
    if (pathname.endsWith(".css")) return "text/css; charset=utf-8";
    if (pathname.endsWith(".js") || pathname.endsWith(".mjs")) {
      return "application/javascript; charset=utf-8";
    }
    if (pathname.endsWith(".json")) return "application/json; charset=utf-8";
    if (pathname.endsWith(".svg")) return "image/svg+xml";
    if (pathname.endsWith(".png")) return "image/png";
    return "application/octet-stream";
  }

  /** Resuelve de forma segura la URL `file://` dentro de `distUrl` evitando path traversal.
   *
   * Args:
   *     pathname (string): Ruta URL solicitada por el navegador.
   *
   * Returns:
   *     URL | null: URL `file://` válida dentro de `./dist/` o `null` si intenta salir.
   */
  private resolveSafeDistFile(pathname: string): URL | null {
    const decodedPath: string = decodeURIComponent(pathname.split("?")[0]);
    const cleanPath: string = decodedPath === "/" ? "/index.html" : decodedPath;
    const relativePath: string = cleanPath.replace(/^\/+/, "");

    const root: URL = new URL(
      this.config.distUrl.endsWith("/") ? this.config.distUrl : `${this.config.distUrl}/`,
    );
    const target: URL = new URL(relativePath, root);

    if (!target.href.startsWith(root.href)) {
      return null;
    }
    return target;
  }

  /** Atiende una petición HTTP sirviendo el archivo correspondiente desde `./dist/`.
   *
   * Args:
   *     req (Request): Petición HTTP entrante.
   *
   * Returns:
   *     Promise<Response>: Respuesta HTTP con el recurso estático o código de error.
   */
  private async handleRequest(req: Request): Promise<Response> {
    const url = new URL(req.url);

    if (url.pathname === "/favicon.ico") {
      return new Response(null, { status: 204 });
    }

    const fileUrl: URL | null = this.resolveSafeDistFile(url.pathname);
    if (!fileUrl) {
      return new Response("Forbidden", { status: 403 });
    }

    try {
      const content: Uint8Array = await Deno.readFile(fileUrl);
      return new Response(content, {
        status: 200,
        headers: { "Content-Type": this.getContentType(fileUrl) },
      });
    } catch (error: unknown) {
      if (error instanceof Deno.errors.NotFound) {
        return new Response("Not Found", { status: 404 });
      }
      const message: string =
        error instanceof Error ? error.message : "Error interno al servir archivo";
      return new Response(message, { status: 500 });
    }
  }

  /** Compila `./dist/` y arranca el servidor HTTP de desarrollo.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     Promise<void>: Ejecuta el build inicial y mantiene activo el servidor HTTP.
   */
  public async start(): Promise<void> {
    await this.builder.run();
    const server = Deno.serve(
      { port: this.config.port, hostname: this.config.hostname },
      (req: Request) => this.handleRequest(req),
    );
    void server.finished;
  }
}

if (import.meta.main) {
  const portValue = Number(Deno.env.get("DEV_PORT") ?? "5173");
  const distUrl: string = new URL("../dist/", import.meta.url).href;
  const devServer = new FrontendDevServer({
    port: Number.isFinite(portValue) && portValue > 0 ? portValue : 5173,
    hostname: "0.0.0.0",
    distUrl,
  });
  await devServer.start();
}
