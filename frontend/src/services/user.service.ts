/** Servicio de gestión de cuenta y perfil del usuario contra la API. */

import { apiClient, type ApiClient } from "../api/client.ts";
import type { PasswordChange, UserResponse, UserUpdate } from "../api/schemas.ts";

/** Gestiona la consulta y edición del perfil y contraseña del usuario autenticado. */
export class UserService {
  private readonly client: ApiClient;

  /** Inicializa el servicio de usuario con el cliente HTTP.
   *
   * Args:
   *     client (ApiClient): Cliente HTTP autenticado usado para las peticiones.
   *
   * Returns:
   *     void: Asigna la instancia del cliente HTTP.
   */
  constructor(client: ApiClient = apiClient) {
    this.client = client;
  }

  /** Obtiene el perfil del usuario autenticado desde `/api/v1/users/me`.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     Promise<UserResponse>: Datos públicos del usuario actual.
   */
  public getProfile(): Promise<UserResponse> {
    return this.client.get<UserResponse>("/api/v1/users/me");
  }

  /** Actualiza campos del perfil del usuario autenticado mediante `PATCH /api/v1/users/me`.
   *
   * Args:
   *     updates (UserUpdate): Datos a actualizar del usuario.
   *
   * Returns:
   *     Promise<UserResponse>: Perfil actualizado devuelto por el backend.
   */
  public updateProfile(updates: UserUpdate): Promise<UserResponse> {
    return this.client.patch<UserResponse>("/api/v1/users/me", {
      body: { ...updates },
    });
  }

  /** Cambia la contraseña del usuario en `/api/v1/users/me/change-password`.
   *
   * Args:
   *     payload (PasswordChange): Contraseña actual y nueva contraseña.
   *
   * Returns:
   *     Promise<{ message: string }>: Mensaje de confirmación del cambio.
   */
  public changePassword(payload: PasswordChange): Promise<{ message: string }> {
    return this.client.post<{ message: string }>("/api/v1/users/me/change-password", {
      body: { ...payload },
    });
  }
}

/** Instancia compartida del servicio de usuario. */
export const userService = new UserService();
