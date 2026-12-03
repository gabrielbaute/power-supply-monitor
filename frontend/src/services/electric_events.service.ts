/** Servicio de consulta de eventos eléctricos contra la API de Power Supply Monitor. */

import { apiClient, type ApiClient } from "../api/client.ts";
import type { ElectricEventListResponse, ElectricEventResponse } from "../api/schemas.ts";

/** Parámetros de consulta para el histórico de eventos eléctricos. */
export interface EventHistoryQuery {
  startDate: string;
  endDate: string;
  skip?: number;
  limit?: number;
}

/** Gestiona las consultas de detalle e histórico de eventos eléctricos. */
export class ElectricEventsService {
  private readonly client: ApiClient;

  /** Inicializa el servicio de eventos eléctricos con el cliente HTTP.
   *
   * Args:
   *     client (ApiClient): Cliente HTTP utilizado para consultar `/api/v1/events`.
   *
   * Returns:
   *     void: Asigna la instancia del cliente HTTP.
   */
  constructor(client: ApiClient = apiClient) {
    this.client = client;
  }

  /** Obtiene el detalle de un evento eléctrico concreto por su UUID en `/api/v1/events/detail`.
   *
   * Args:
   *     eventId (string): Identificador UUID del evento eléctrico.
   *
   * Returns:
   *     Promise<ElectricEventResponse>: Detalle del evento eléctrico solicitado.
   */
  public getEventDetail(eventId: string): Promise<ElectricEventResponse> {
    return this.client.get<ElectricEventResponse>("/api/v1/events/detail", {
      params: { event_id: eventId },
    });
  }

  /** Obtiene el histórico paginado de eventos eléctricos en `/api/v1/events/history`.
   *
   * Args:
   *     query (EventHistoryQuery): Rango temporal con zona horaria (`startDate`, `endDate`) y paginación (`skip`, `limit`).
   *
   * Returns:
   *     Promise<ElectricEventListResponse>: Lista paginada de eventos y conteo total.
   */
  public getEventHistory(query: EventHistoryQuery): Promise<ElectricEventListResponse> {
    return this.client.get<ElectricEventListResponse>("/api/v1/events/history", {
      params: {
        start_date: query.startDate,
        end_date: query.endDate,
        skip: query.skip ?? 0,
        limit: query.limit ?? 100,
      },
    });
  }
}

/** Instancia compartida del servicio de eventos eléctricos. */
export const electricEventsService = new ElectricEventsService();
