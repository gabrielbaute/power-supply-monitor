/** Gestión del token de autenticación devuelto por el backend. */

import type { Token } from "./schemas.ts";

/** Almacena y formatea el token `Token` tal como lo entrega el backend. */
export class TokenStore {
  private token: Token | null = null;

  /** Guarda o limpia el objeto `Token` retornado por el backend.
   *
   * Args:
   *     token (Token | null): Token recibido del backend o `null`.
   *
   * Returns:
   *     void: Actualiza el token almacenado.
   */
  public set(token: Token | null): void {
    this.token = token;
  }

  /** Devuelve el token almacenado actualmente.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     Token | null: Objeto `Token` actual o `null`.
   */
  public get(): Token | null {
    return this.token;
  }

  /** Construye el valor de la cabecera `Authorization` a partir del `Token` del backend.
   *
   * Args:
   *     Ninguno.
   *
   * Returns:
   *     string | null: Cabecera lista para usar o `null` si no hay token.
   */
  public getAuthorizationHeader(): string | null {
    if (!this.token?.access_token) {
      return null;
    }
    const tokenType: string = this.token.token_type.trim() || "bearer";
    const normalizedScheme: string =
      `${tokenType.charAt(0).toUpperCase()}${tokenType.slice(1).toLowerCase()}`;
    return `${normalizedScheme} ${this.token.access_token}`;
  }
}
