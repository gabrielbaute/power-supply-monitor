/** Definición de errores tipados del cliente HTTP para la API de Power Supply Monitor. */

import type { HTTPValidationError } from "./schemas.ts";

/** Estructura de error devuelta por los manejadores de excepciones del backend. */
export interface BackendErrorPayload {
  status?: string;
  code?: string;
  message?: string;
  details?: Record<string, unknown>;
}

/** Excepción lanzada cuando una petición HTTP hacia la API falla. */
export class ApiClientError extends Error {
  public readonly status: number;
  public readonly code?: string;
  public readonly details?: Record<string, unknown> | HTTPValidationError["detail"];

  /** Inicializa una instancia de `ApiClientError`.
   *
   * Args:
   *     message (string): Mensaje descriptivo del error.
   *     status (number): Código de estado HTTP de la respuesta.
   *     code (string | undefined): Código de error dominial del backend.
   *     details (Record<string, unknown> | HTTPValidationError["detail"] | undefined): Detalles del error.
   *
   * Returns:
   *     void: Configura los atributos del error.
   */
  constructor(
    message: string,
    status: number,
    code?: string,
    details?: Record<string, unknown> | HTTPValidationError["detail"],
  ) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}
