# Generador de Schemas de TS a partir de OpenAPI
Este script genera un archivo en `frontend\src\api\schemas.ts` que contiene los esquemas generados por la API. Fue generado con ayuda de Gemini, luego de sufrir un rato buscando alternativas para ejecutar una generación automática de esquemas de API sin depender de Node o NPM.

Se puede ejecutar con:
```shell
uv run -m dev.schema_generator.generate_schemas
```
