/** Procesador de respuestas y errores HTTP de la API de Power Supply Monitor. */

import type { HTTPValidationError } from "./schemas.ts";
import { ApiClientError, type BackendErrorPayload } from "./errors.ts";

/** Interpreta respuestas exitosas o fallidas de `fetch`. */
export class ResponseHandler {
  /** Convierte una respuesta HTTP fallida en `ApiClientError` y lo lanza.
   *
   * Args:
   *     response (Response): Respuesta HTTP con estado de error.
   *
   * Returns:
   *     Promise<never>: Nunca retorna; lanza `ApiClientError`.
   *
   * Raises:
   *     ApiClientError: Error con código HTTP, mensaje y detalles del backend.
   */
  public async throwError(response: Response): Promise<never> {
    let errorMessage = `Error HTTP ${response.status}: ${response.statusText}`;
    let errorCode: string | undefined;
    let errorDetails: Record<string, unknown> | HTTPValidationError["detail"] | undefined;

    try {
      const data: unknown = await response.json();
      if (data && typeof data === "object") {
        const payload = data as BackendErrorPayload & HTTPValidationError;
        if (typeof payload.message === "string" && payload.message.trim() !== "") {
          errorMessage = payload.message;
        } else if (Array.isArray(payload.detail) && payload.detail.length > 0) {
          errorMessage = payload.detail.map((item) => item.msg).join("; ");
          errorDetails = payload.detail;
        }
        if (typeof payload.code === "string") {
          errorCode = payload.code;
        }
        if (payload.details && typeof payload.details === "object") {
          errorDetails = payload.details;
        }
      }
    } catch {
      const textBody: string = await response.text().catch(() => "");
      if (textBody.trim() !== "") {
        errorMessage = textBody;
      }
    }

    throw new ApiClientError(errorMessage, response.status, errorCode, errorDetails);
  }

  /** Valida la respuesta HTTP y devuelve el cuerpo JSON deserializado.
   *
   * Args:
   *     response (Response): Respuesta devuelta por `fetch`.
   *
   * Returns:
   *     Promise<TResponse>: Datos deserializados del cuerpo de respuesta.
   *
   * Raises:
   *     ApiClientError: Cuando `!response.ok`.
   */
  public async parse<TResponse>(response: Response): Promise<TResponse> {
    if (!response.ok) {
      await this.throwError(response);
    }

    if (response.status === 204) {
      return undefined as TResponse;
    }

    return (await response.json()) as TResponse;
  }
}
