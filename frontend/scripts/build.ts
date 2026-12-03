/** Orquestador de compilación del frontend (Tailwind CSS + esbuild + Vue SFC) hacia `dist/`. */

import * as esbuild from "https://deno.land/x/esbuild@v0.24.2/mod.js";
import { DistCleaner } from "./clean.ts";
import { VueSfcTransformer } from "./vue_compiler.ts";

/** Estructura mínima leída desde `ende.json`. */
interface EndeManifest {
  version?: string;
}

const VUE_BROWSER_ESM_URL = "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";

/** Ejecuta el pipeline completo de compilación estática del frontend. */
export class FrontendBuilder {
  private readonly cleaner: DistCleaner;
  private readonly vueTransformer: VueSfcTransformer;

  /** Inicializa el constructor de frontend con sus utilidades de limpieza y compilación Vue.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     void: Instancia las dependencias internas del build.
   */
  constructor() {
    this.cleaner = new DistCleaner("./dist");
    this.vueTransformer = new VueSfcTransformer();
  }

  /** Resuelve la ruta del ejecutable de Tailwind CSS CLI priorizando `./.tools/`.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     Promise<string>: Ruta al binario local en `./.tools/` o `"tailwindcss"` en `PATH`.
   */
  private async resolveTailwindBinary(): Promise<string> {
    const candidates: string[] = [
      "./.tools/tailwindcss.exe",
      "./.tools/tailwindcss",
    ];

    for (const candidate of candidates) {
      try {
        const stat = await Deno.stat(candidate);
        if (stat.isFile) {
          return candidate;
        }
      } catch {
        // Continúa evaluando el siguiente candidato.
      }
    }

    return "tailwindcss";
  }

  /** Lee la versión declarada en `ende.json`.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     Promise<string>: Versión definida en `ende.json` o `"0.1.0"`.
   */
  private async readFrontendVersion(): Promise<string> {
    try {
      const raw: string = await Deno.readTextFile("./ende.json");
      const manifest = JSON.parse(raw) as EndeManifest;
      return manifest.version?.trim() || "0.1.0";
    } catch {
      return "0.1.0";
    }
  }

  /** Resuelve `URL_BASE` desde variables de entorno o desde el archivo `.env` local.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     Promise<string>: Valor configurado de `URL_BASE` o cadena vacía si no existe.
   */
  private async resolveApiBaseUrl(): Promise<string> {
    const fromEnv: string = (Deno.env.get("URL_BASE") ?? "").trim();
    if (fromEnv !== "") {
      return fromEnv;
    }

    try {
      const envContent: string = await Deno.readTextFile("./.env");
      for (const rawLine of envContent.split(/\r?\n/)) {
        const line: string = rawLine.trim();
        if (!line || line.startsWith("#")) {
          continue;
        }
        const separatorIndex: number = line.indexOf("=");
        if (separatorIndex === -1) {
          continue;
        }
        const key: string = line.slice(0, separatorIndex).trim();
        if (key === "URL_BASE") {
          return line
            .slice(separatorIndex + 1)
            .trim()
            .replace(/^["']|["']$/g, "");
        }
      }
    } catch {
      // Si no existe `.env`, se devuelve cadena vacía para usar el respaldo del cliente.
    }

    return "";
  }

  /** Crea el plugin de `esbuild` encargado de resolver `"vue"` y compilar archivos `.vue`.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     esbuild.Plugin: Plugin listo para registrar en `esbuild.build`.
   */
  private createVuePlugin(): esbuild.Plugin {
    const transformer = this.vueTransformer;
    return {
      name: "vue-sfc-loader",
      setup(build: esbuild.PluginBuild): void {
        build.onResolve({ filter: /^vue$/ }, () => ({
          path: VUE_BROWSER_ESM_URL,
          external: true,
        }));

        build.onLoad({ filter: /\.vue$/ }, async (args) => {
          const source: string = await Deno.readTextFile(args.path);
          const contents: string = transformer.transform(source, args.path);
          return { contents, loader: "ts" };
        });
      },
    };
  }

  /** Ejecuta Tailwind CSS CLI para compilar `styles/input.css` hacia `dist/app.css`.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     Promise<void>: Completa cuando `dist/app.css` ha sido generado.
   *
   * Raises:
   *     Error: Si el ejecutable de Tailwind CSS retorna un código de salida distinto de cero.
   */
  private async buildStyles(): Promise<void> {
    const binaryPath: string = await this.resolveTailwindBinary();
    const command = new Deno.Command(binaryPath, {
      args: ["-i", "./styles/input.css", "-o", "./dist/app.css", "--minify"],
      stdout: "inherit",
      stderr: "inherit",
    });
    const status = await command.output();
    if (!status.success) {
      throw new Error("Falló la compilación de estilos con Tailwind CSS CLI.");
    }
  }

  /** Ejecuta `esbuild` para generar `dist/main.js` e inyectar `URL_BASE` y versión del frontend.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     Promise<void>: Completa cuando `dist/main.js` queda empaquetado.
   */
  private async buildScripts(): Promise<void> {
    const envBaseUrl: string = await this.resolveApiBaseUrl();
    const frontendVersion: string = await this.readFrontendVersion();

    await esbuild.build({
      entryPoints: ["./src/main.ts"],
      bundle: true,
      minify: true,
      sourcemap: false,
      format: "esm",
      outfile: "./dist/main.js",
      plugins: [this.createVuePlugin()],
      define: {
        "globalThis.__API_BASE_URL__": JSON.stringify(envBaseUrl),
        "globalThis.__FRONTEND_VERSION__": JSON.stringify(frontendVersion),
      },
    });
    await esbuild.stop();
  }

  /** Copia `index.html` al directorio `dist/` ajustando las rutas de salida para producción.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     Promise<void>: Escribe `dist/index.html`.
   */
  private async copyHtml(): Promise<void> {
    const rawHtml: string = await Deno.readTextFile("./index.html");
    const productionHtml: string = rawHtml.replaceAll("./dist/", "./");
    await Deno.writeTextFile("./dist/index.html", productionHtml);
  }

  /** Ejecuta todas las etapas de compilación en orden secuencial.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     Promise<void>: Completa cuando todos los artefactos están listos en `dist/`.
   */
  public async run(): Promise<void> {
    await this.cleaner.run();
    await this.buildStyles();
    await this.buildScripts();
    await this.copyHtml();
  }
}

if (import.meta.main) {
  const builder = new FrontendBuilder();
  await builder.run();
}
