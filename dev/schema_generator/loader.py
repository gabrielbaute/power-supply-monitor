"""Cargador de documentos OpenAPI desde origen HTTP/HTTPS o archivo local."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any
from urllib.error import URLError
from urllib.request import urlopen


class OpenAPISchemaLoader:
    """Obtiene y deserializa un esquema OpenAPI en formato JSON."""

    def __init__(self, source: str, timeout: float = 10.0) -> None:
        """Inicializa el cargador con el origen del esquema y el timeout de red.

        Args:
            source (str): URL hacia `/openapi.json` o ruta a un archivo JSON local.
            timeout (float): Límite de espera en segundos cuando el origen es una URL.
        """
        self.source: str = source
        self.timeout: float = timeout

    def _read_raw_source(self) -> str:
        """Lee el contenido crudo del esquema desde la URL o desde el sistema de archivos.

        Returns:
            str: Contenido JSON en texto plano.

        Raises:
            RuntimeError: Si ocurre un error de red o de lectura de archivo.
        """
        try:
            if self.source.startswith(("http://", "https://")):
                with urlopen(self.source, timeout=self.timeout) as response:
                    return response.read().decode("utf-8")
            return Path(self.source).read_text(encoding="utf-8")
        except (URLError, OSError, UnicodeDecodeError) as exc:
            raise RuntimeError(
                f"No se pudo leer el esquema OpenAPI desde '{self.source}': {exc}"
            ) from exc

    def load(self) -> dict[str, Any]:
        """Parsea el contenido JSON del esquema OpenAPI y valida su estructura raíz.

        Returns:
            dict[str, Any]: Documento OpenAPI deserializado.

        Raises:
            RuntimeError: Si el JSON es inválido o su raíz no es un objeto.
        """
        raw_content: str = self._read_raw_source()
        try:
            parsed: Any = json.loads(raw_content)
        except json.JSONDecodeError as exc:
            raise RuntimeError(
                f"El contenido obtenido desde '{self.source}' no es JSON válido: {exc}"
            ) from exc

        if not isinstance(parsed, dict):
            raise RuntimeError("El esquema OpenAPI raíz debe ser un objeto JSON.")

        return parsed
