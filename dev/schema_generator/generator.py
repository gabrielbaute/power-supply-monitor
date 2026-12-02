"""Traductor de esquemas OpenAPI `components.schemas` hacia código TypeScript."""

from __future__ import annotations

import re
from typing import Any, Optional


class TypeScriptSchemaGenerator:
    """Convierte definiciones de esquemas OpenAPI en interfaces, tipos y constantes TS."""

    PRIMITIVE_TYPE_MAP: dict[str, str] = {
        "string": "string",
        "integer": "number",
        "number": "number",
        "boolean": "boolean",
        "null": "null",
    }

    def __init__(self, openapi_doc: dict[str, Any]) -> None:
        """Inicializa el generador extrayendo los esquemas de `components.schemas`.

        Args:
            openapi_doc (dict[str, Any]): Documento completo OpenAPI deserializado.
        """
        self.openapi_doc: dict[str, Any] = openapi_doc
        components: Any = openapi_doc.get("components", {})
        schemas: Any = components.get("schemas", {}) if isinstance(components, dict) else {}
        self.schemas: dict[str, dict[str, Any]] = {
            str(name): schema
            for name, schema in schemas.items()
            if isinstance(schema, dict)
        }

    @staticmethod
    def _sanitize_identifier(raw_name: str) -> str:
        """Limpia un nombre para que sea un identificador válido en TypeScript.

        Args:
            raw_name (str): Nombre original del esquema o miembro.

        Returns:
            str: Identificador válido en TypeScript.
        """
        cleaned: str = re.sub(r"[^A-Za-z0-9_]", "_", raw_name)
        if not cleaned:
            return "GeneratedSchema"
        if cleaned[0].isdigit():
            cleaned = f"_{cleaned}"
        return cleaned

    @staticmethod
    def _format_property_key(prop_name: str) -> str:
        """Formatea la clave de una propiedad dentro de una interfaz TypeScript.

        Args:
            prop_name (str): Nombre de campo en el esquema OpenAPI.

        Returns:
            str: Clave sin comillas si es identificador válido, o escapada entre comillas.
        """
        if re.match(r"^[A-Za-z_$][A-Za-z0-9_$]*$", prop_name):
            return prop_name
        escaped: str = prop_name.replace("\\", "\\\\").replace('"', '\\"')
        return f'"{escaped}"'

    @staticmethod
    def _resolve_ref_name(ref_path: str) -> str:
        """Obtiene el nombre del tipo referenciado a partir de una ruta `$ref`.

        Args:
            ref_path (str): Referencia JSON Pointer, por ejemplo `#/components/schemas/Token`.

        Returns:
            str: Nombre sanitizado del esquema referenciado.
        """
        entity_name: str = ref_path.rstrip("/").split("/")[-1]
        return TypeScriptSchemaGenerator._sanitize_identifier(entity_name)

    def _resolve_combiner(self, schema_node: dict[str, Any], key: str, separator: str) -> Optional[str]:
        """Resuelve composiciones de tipos como `anyOf`, `oneOf` o `allOf`.

        Args:
            schema_node (dict[str, Any]): Nodo del esquema OpenAPI.
            key (str): Clave combinadora (`anyOf`, `oneOf` o `allOf`).
            separator (str): Separador TypeScript (` | ` o ` & `).

        Returns:
            Optional[str]: Expresión compuesta o `None` si no aplica.
        """
        variants: Any = schema_node.get(key)
        if not isinstance(variants, list) or not variants:
            return None

        resolved_variants: list[str] = []
        for variant in variants:
            ts_variant: str = self._resolve_type(variant)
            if ts_variant not in resolved_variants:
                resolved_variants.append(ts_variant)
        return separator.join(resolved_variants)

    def _resolve_enum_literals(self, enum_values: list[Any]) -> Optional[str]:
        """Convierte una lista de valores `enum` en una unión de literales TypeScript.

        Args:
            enum_values (list[Any]): Valores literales permitidos por el esquema.

        Returns:
            Optional[str]: Unión de literales o `None` si la lista está vacía.
        """
        literal_items: list[str] = []
        for val in enum_values:
            if isinstance(val, str):
                escaped: str = val.replace("\\", "\\\\").replace("'", "\\'")
                literal_items.append(f"'{escaped}'")
            elif isinstance(val, bool):
                literal_items.append("true" if val else "false")
            elif isinstance(val, (int, float)):
                literal_items.append(str(val))
            elif val is None:
                literal_items.append("null")
        return " | ".join(literal_items) if literal_items else None

    def _resolve_type(self, schema_node: Any) -> str:
        """Resuelve un nodo de esquema OpenAPI hacia su equivalente en TypeScript.

        Args:
            schema_node (Any): Definición de tipo, propiedad o sub-esquema OpenAPI.

        Returns:
            str: Tipo TypeScript resultante.
        """
        if not isinstance(schema_node, dict):
            return "unknown"

        if "$ref" in schema_node and isinstance(schema_node["$ref"], str):
            return self._resolve_ref_name(schema_node["$ref"])

        for combiner, sep in (("anyOf", " | "), ("oneOf", " | "), ("allOf", " & ")):
            composed: Optional[str] = self._resolve_combiner(schema_node, combiner, sep)
            if composed is not None:
                return composed

        enum_values: Any = schema_node.get("enum")
        if isinstance(enum_values, list):
            resolved_enum: Optional[str] = self._resolve_enum_literals(enum_values)
            if resolved_enum is not None:
                return resolved_enum

        node_type: Any = schema_node.get("type")
        if isinstance(node_type, list):
            union_types: list[str] = []
            for item_type in node_type:
                mapped: str = self._resolve_type({"type": item_type})
                if mapped not in union_types:
                    union_types.append(mapped)
            return " | ".join(union_types) if union_types else "unknown"

        if node_type == "array":
            item_ts_type: str = self._resolve_type(schema_node.get("items", {}))
            if " | " in item_ts_type or " & " in item_ts_type:
                return f"({item_ts_type})[]"
            return f"{item_ts_type}[]"

        if node_type == "object":
            additional: Any = schema_node.get("additionalProperties")
            if isinstance(additional, dict):
                return f"Record<string, {self._resolve_type(additional)}>"
            return "Record<string, unknown>"

        if isinstance(node_type, str) and node_type in self.PRIMITIVE_TYPE_MAP:
            return self.PRIMITIVE_TYPE_MAP[node_type]

        return "unknown"

    def _render_string_enum(
        self, enum_name: str, enum_values: list[str], description: Optional[str]
    ) -> str:
        """Genera un tipo unión de cadenas y su objeto constante asociado en TypeScript.

        Args:
            enum_name (str): Nombre del tipo en TypeScript.
            enum_values (list[str]): Valores de cadena del enumerador.
            description (Optional[str]): Descripción opcional del esquema.

        Returns:
            str: Código TypeScript para el tipo y la constante.
        """
        lines: list[str] = []
        if description:
            lines.append(f"/** {description.strip()} */")

        literals: list[str] = []
        const_entries: list[str] = []
        for raw_val in enum_values:
            escaped: str = raw_val.replace("\\", "\\\\").replace("'", "\\'")
            literals.append(f"'{escaped}'")
            member_key: str = self._sanitize_identifier(raw_val.upper())
            const_entries.append(f"  {member_key}: '{escaped}',")

        lines.append(f"export type {enum_name} = {' | '.join(literals)};")
        lines.append(f"export const {enum_name}Values = {{")
        lines.extend(const_entries)
        lines.append("} as const;")
        return "\n".join(lines)

    def _render_interface(self, schema_name: str, schema_def: dict[str, Any]) -> str:
        """Genera una interfaz TypeScript para un esquema de objeto OpenAPI.

        Args:
            schema_name (str): Nombre de la interfaz TypeScript.
            schema_def (dict[str, Any]): Definición del esquema de objeto.

        Returns:
            str: Declaración `export interface` en TypeScript.
        """
        properties: Any = schema_def.get("properties", {})
        required_raw: Any = schema_def.get("required", [])
        required_set: set[str] = (
            {str(item) for item in required_raw} if isinstance(required_raw, list) else set()
        )
        description: Optional[str] = (
            schema_def.get("description") if isinstance(schema_def.get("description"), str) else None
        )

        lines: list[str] = []
        if description:
            lines.append(f"/** {description.strip()} */")
        lines.append(f"export interface {schema_name} {{")

        if isinstance(properties, dict):
            for prop_name, prop_schema in properties.items():
                prop_key: str = str(prop_name)
                formatted_key: str = self._format_property_key(prop_key)
                optional_marker: str = "" if prop_key in required_set else "?"
                ts_type: str = self._resolve_type(prop_schema)

                prop_desc: Any = (
                    prop_schema.get("description") if isinstance(prop_schema, dict) else None
                )
                if isinstance(prop_desc, str) and prop_desc.strip():
                    lines.append(f"  /** {prop_desc.strip()} */")
                lines.append(f"  {formatted_key}{optional_marker}: {ts_type};")

        lines.append("}")
        return "\n".join(lines)

    def generate(self) -> str:
        """Construye el código TypeScript completo para todos los esquemas cargados.

        Returns:
            str: Contenido TypeScript listo para escribirse en disco.
        """
        blocks: list[str] = [
            "/* Archivo generado automáticamente desde OpenAPI. No editar manualmente. */",
        ]

        for raw_name, schema_def in self.schemas.items():
            ts_name: str = self._sanitize_identifier(raw_name)
            enum_values: Any = schema_def.get("enum")
            node_type: Any = schema_def.get("type")
            description: Optional[str] = (
                schema_def.get("description")
                if isinstance(schema_def.get("description"), str)
                else None
            )

            if isinstance(enum_values, list) and enum_values and all(
                isinstance(v, str) for v in enum_values
            ):
                blocks.append(self._render_string_enum(ts_name, enum_values, description))
            elif node_type == "object" or "properties" in schema_def:
                blocks.append(self._render_interface(ts_name, schema_def))
            else:
                resolved: str = self._resolve_type(schema_def)
                if description:
                    blocks.append(f"/** {description.strip()} */\nexport type {ts_name} = {resolved};")
                else:
                    blocks.append(f"export type {ts_name} = {resolved};")

        return "\n\n".join(blocks) + "\n"
