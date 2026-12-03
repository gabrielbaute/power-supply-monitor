/** Servicio de autenticación contra la API de Power Supply Monitor. */

import { apiClient, type ApiClient } from "../api/client.ts";
import type {
  PasswordResetConfirm,
  Token,
  UserRegisterRequest,
  UserResponse,
} from "../api/schemas.ts";

/** Gestiona el inicio de sesión, registro y recuperación de credenciales. */
export class AuthService {
  private readonly client: ApiClient;

  /** Inicializa el servicio de autenticación con el cliente HTTP.
   *
   * Args:
   *     client (ApiClient): Cliente HTTP utilizado para las peticiones.
   *
   * Returns:
   *     void: Asigna la instancia del cliente HTTP.
   */
  constructor(client: ApiClient = apiClient) {
    this.client = client;
  }

  /** Inicia sesión en `/api/v1/auth/login` y guarda el `Token` en el cliente.
   *
   * Args:
   *     email (string): Correo electrónico enviado como `username` en OAuth2.
   *     password (string): Contraseña del usuario.
   *
   * Returns:
   *     Promise<Token>: Objeto `Token` devuelto por el backend.
   */
  public async login(email: string, password: string): Promise<Token> {
    const formData = new URLSearchParams();
    formData.set("username", email);
    formData.set("password", password);

    const token: Token = await this.client.post<Token>("/api/v1/auth/login", {
      body: formData,
      requiresAuth: false,
    });

    this.client.tokens.set(token);
    return token;
  }

  /** Registra un nuevo usuario en `/api/v1/auth/register`.
   *
   * Args:
   *     payload (UserRegisterRequest): Datos de registro del usuario.
   *
   * Returns:
   *     Promise<UserResponse>: Datos públicos del usuario registrado.
   */
  public register(payload: UserRegisterRequest): Promise<UserResponse> {
    return this.client.post<UserResponse>("/api/v1/auth/register", {
      body: { ...payload },
      requiresAuth: false,
    });
  }

  /** Solicita el envío del enlace de recuperación de contraseña.
   *
   * Args:
   *     email (string): Correo electrónico asociado a la cuenta.
   *
   * Returns:
   *     Promise<{ message: string }>: Mensaje de confirmación del servidor.
   */
  public requestPasswordRecovery(email: string): Promise<{ message: string }> {
    return this.client.post<{ message: string }>("/api/v1/auth/password-recovery", {
      params: { email },
      requiresAuth: false,
    });
  }

  /** Restablece la contraseña mediante el token de recuperación.
   *
   * Args:
   *     payload (PasswordResetConfirm): Token de recuperación y nueva contraseña.
   *
   * Returns:
   *     Promise<{ message: string }>: Mensaje de confirmación del cambio.
   */
  public resetPassword(payload: PasswordResetConfirm): Promise<{ message: string }> {
    return this.client.post<{ message: string }>("/api/v1/auth/reset-password", {
      body: { ...payload },
      requiresAuth: false,
    });
  }

  /** Cierra la sesión limpiando el token almacenado en el cliente.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     void: Elimina el token activo en el cliente HTTP.
   */
  public logout(): void {
    this.client.tokens.set(null);
  }
}

/** Instancia compartida del servicio de autenticación. */
export const authService = new AuthService();
