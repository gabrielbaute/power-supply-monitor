"""Script principal para generar `schemas.ts` a partir de la configuración definida."""

from pathlib import Path
from typing import Any

from dev.schema_generator.config import CONFIG, SchemaGeneratorConfig
from dev.schema_generator.generator import TypeScriptSchemaGenerator
from dev.schema_generator.loader import OpenAPISchemaLoader
from dev.schema_generator.writer import SchemaOutputWriter


class OpenAPIToTypeScriptPipeline:
    """Coordina la carga, generación y escritura de esquemas TypeScript."""

    def __init__(self, config: SchemaGeneratorConfig) -> None:
        """Inicializa el pipeline usando la configuración proporcionada.

        Args:
            config (SchemaGeneratorConfig): Configuración con origen, salida y timeout.
        """
        self.config: SchemaGeneratorConfig = config
        self.loader: OpenAPISchemaLoader = OpenAPISchemaLoader(
            source=config.source,
            timeout=config.timeout,
        )
        self.writer: SchemaOutputWriter = SchemaOutputWriter(output_path=config.output_path)

    def run(self) -> Path:
        """Ejecuta el proceso completo de generación y devuelve la ruta escrita.

        Returns:
            Path: Ruta del archivo TypeScript generado.
        """
        openapi_doc: dict[str, Any] = self.loader.load()
        generator: TypeScriptSchemaGenerator = TypeScriptSchemaGenerator(openapi_doc=openapi_doc)
        ts_content: str = generator.generate()
        return self.writer.write(content=ts_content)


def main() -> None:
    """Punto de entrada directo del script sin argumentos de línea de comandos."""
    pipeline = OpenAPIToTypeScriptPipeline(config=CONFIG)
    output_file: Path = pipeline.run()
    print(f"Esquemas TypeScript generados en: {output_file}")


if __name__ == "__main__":
    main()
