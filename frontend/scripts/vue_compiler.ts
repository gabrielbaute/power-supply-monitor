/** Compilador de archivos `.vue` (SFC) a módulos TypeScript/JavaScript para esbuild. */

import { compileTemplate, parse } from "https://esm.sh/@vue/compiler-sfc@3.5.13";

/** Transforma un archivo `.vue` separado de su `.ts` en un módulo ES listo para bundlear. */
export class VueSfcTransformer {
  /** Compila el código fuente de un archivo `.vue` en código JavaScript válido.
   *
   * Args:
   *     source (string): Contenido completo del archivo `.vue`.
   *     filename (string): Ruta o nombre del archivo `.vue` que se está compilando.
   *
   * Returns:
   *     string: Código JavaScript resultante que exporta el componente con su función `render`.
   *
   * Raises:
   *     Error: Si existen errores de sintaxis en el bloque `<template>` del archivo `.vue`.
   */
  public transform(source: string, filename: string): string {
    const { descriptor, errors } = parse(source, { filename });
    if (errors.length > 0) {
      throw new Error(`Error al parsear ${filename}: ${errors.map((e) => e.message).join("; ")}`);
    }

    const scriptContent: string = descriptor.scriptSetup?.content ?? descriptor.script?.content ?? "export default {};";
    let templateCode = "";

    if (descriptor.template) {
      const compiled = compileTemplate({
        source: descriptor.template.content,
        filename,
        id: filename,
      });

      if (compiled.errors.length > 0) {
        throw new Error(`Error en plantilla de ${filename}: ${compiled.errors.join("; ")}`);
      }
      templateCode = compiled.code;
    }

    const rewrittenScript: string = scriptContent.replace(
      /export\s+default\s+/,
      "const __sfc__ = ",
    );

    return [
      rewrittenScript,
      templateCode,
      templateCode ? "__sfc__.render = render;" : "",
      "export default __sfc__;",
    ].join("\n");
  }
}
