"""Configuración directa del script de generación de esquemas TypeScript."""

from dataclasses import dataclass
from pathlib import Path


@dataclass(frozen=True)
class SchemaGeneratorConfig:
    """Parámetros estáticos de ejecución para el script generador.

    Attributes:
        source (str): URL del endpoint `/openapi.json` o ruta local a un archivo JSON.
        output_path (Path): Ruta de destino donde se escribirá `schemas.ts`.
        timeout (float): Tiempo máximo de espera en segundos para peticiones HTTP.
    """

    source: str = "http://localhost:8095/openapi.json"
    output_path: Path = Path("frontend/src/api/schemas.ts")
    timeout: float = 10.0


CONFIG = SchemaGeneratorConfig()
