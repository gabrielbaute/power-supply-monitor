"""Escritor de archivos TypeScript generados en el sistema de archivos."""

from pathlib import Path


class SchemaOutputWriter:
    """Persiste el contenido TypeScript generado en la ruta configurada."""

    def __init__(self, output_path: Path) -> None:
        """Inicializa el escritor con la ruta de salida del archivo.

        Args:
            output_path (Path): Ruta destino del archivo generado.
        """
        self.output_path: Path = output_path

    def write(self, content: str) -> Path:
        """Crea directorios intermedios si faltan y escribe el archivo en UTF-8.

        Args:
            content (str): Código TypeScript a guardar.

        Returns:
            Path: Ruta final escrita.
        """
        self.output_path.parent.mkdir(parents=True, exist_ok=True)
        self.output_path.write_text(content, encoding="utf-8")
        return self.output_path
