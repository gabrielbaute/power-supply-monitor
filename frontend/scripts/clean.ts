/** Utilidad de limpieza del directorio de salida `dist/`. */

/** Gestiona la eliminación y recreación limpia del directorio de compilación. */
export class DistCleaner {
  private readonly distDir: string;

  /** Inicializa el limpiador con la ruta del directorio de salida.
   *
   * Args:
   *     distDir (string): Ruta relativa o absoluta hacia `dist/`.
   *
   * Returns:
   *     void: Asigna la ruta del directorio objetivo.
   */
  constructor(distDir = "./dist") {
    this.distDir = distDir;
  }

  /** Elimina el directorio `dist/` si existe y lo crea nuevamente vacío.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     Promise<void>: Completa cuando `dist/` queda vacío y listo.
   */
  public async run(): Promise<void> {
    try {
      await Deno.remove(this.distDir, { recursive: true });
    } catch (error: unknown) {
      if (!(error instanceof Deno.errors.NotFound)) {
        throw error;
      }
    }
    await Deno.mkdir(this.distDir, { recursive: true });
  }
}

if (import.meta.main) {
  const cleaner = new DistCleaner();
  await cleaner.run();
}
