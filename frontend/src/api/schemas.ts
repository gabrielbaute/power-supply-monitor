/* Archivo generado automáticamente desde OpenAPI. No editar manualmente. */

export interface Body_login_for_access_token_api_v1_auth_login_post {
  grant_type?: string | null;
  username: string;
  password: string;
  scope?: string;
  client_id?: string | null;
  client_secret?: string | null;
}

/** Respuesta de lista de varios eventos eléctricos. Para consultas masivas en la base de datos.

Attributes:
    events (List[ElectricEventResponse]): Lista de objetos ElectricEventResponse
    count (int): Total de eventos traídos desde la base de datos. */
export interface ElectricEventListResponse {
  events?: ElectricEventResponse[];
  count?: number;
}

/** Modelo de respuesta del registro de un evento eléctrico.

Attributes:
    id (UUID): ID de registro de la falla/evento eléctrico.
    start_timestamp (datetime): Marca de tiempo de inicio del evento.
    end_timestamp (Optional[datetime]): Marca de tiempo de finalización del evento.
    latitude (float): Latitud de la ubicación desde donde se emite el registro de evento.
    longitude (float): Longitud de la ubicación desde donde se emite el registro de evento.
    event_type (EventType): Tipo de evento, corte o fluctuación. */
export interface ElectricEventResponse {
  id: string;
  start_timestamp: string;
  end_timestamp?: string | null;
  latitude: number;
  longitude: number;
  event_type: EventType;
}

/** Tipo de evento eléctrico.

Attributes:
    CORTE (str): Corte eléctrico.
    CAIDA_TENSION (str): Caída de la tensión eléctrica en la red.
    FLUCTUACION (str): Fluctuación o pico en la red eléctrica. */
export type EventType = 'CORTE' | 'CAIDA_TENSION' | 'FLUCTUACION';
export const EventTypeValues = {
  CORTE: 'CORTE',
  CAIDA_TENSION: 'CAIDA_TENSION',
  FLUCTUACION: 'FLUCTUACION',
} as const;

export interface HTTPValidationError {
  detail?: ValidationError[];
}

/** Esquema para el payload de notificaciones a través de NTFY.

Attributes:
    title (Optional[str]): Título principal de la notificación.
    event (Optional[str]): Identificador técnico del evento (opcional).
    priority (NTFYPriority): Nivel de prioridad de la notificación.
    description (Optional[str]): Cuerpo principal del mensaje.
    tags (Optional[str]): Etiquetas o emojis separados por comas.
    click (Optional[str]): URL que se abre al hacer clic sobre la notificación.
    icon (Optional[HttpUrl]): URL del icono/logo de la aplicación.
    url (Optional[str]): URL de adjunto o acción.
    data (Optional[Dict[str, Any]]): Metadatos adicionales. */
export interface NTFYPayload {
  title?: string | null;
  event?: string | null;
  priority?: NTFYPriority;
  description?: string | null;
  tags?: string | null;
  click?: string | null;
  icon?: string | null;
  url?: string | null;
  data?: Record<string, unknown> | null;
}

/** Representa los niveles de prioridad de notificación para ntfy.

Attributes:
    MAX (int): Prioridad máxima / urgente (ID: 5).
    HIGH (int): Prioridad alta (ID: 4).
    DEFAULT (int): Prioridad por defecto (ID: 3).
    LOW (int): Prioridad baja (ID: 2).
    MIN (int): Prioridad mínima (ID: 1). */
export type NTFYPriority = 5 | 4 | 3 | 2 | 1;

/** Esquema para el cambio de contraseña.

Args:
    current_password (str): Contraseña actual.
    new_password (str): Nueva contraseña. */
export interface PasswordChange {
  current_password: string;
  new_password: string;
}

/** Esquema para confirmación de cambio de contraseña.

Args:
    token (str): Token JWT para cambio de contraseña.
    new_password (str): Nueva contraseña. */
export interface PasswordResetConfirm {
  token: string;
  new_password: string;
}

/** Esquema para el token.

Args:
    access_token (str): Token de acceso.
    token_type (str): Tipo de token */
export interface Token {
  access_token: string;
  token_type: string;
}

/** Modelo de solicitud de registro de un nuevo usuario.

Attributes:
    username (str): Nombre de usuario único en el sistema.
    email (EmailStr): Correo electrónico del usuario.
    password (str): Contraseña en texto plano (será hasheada en el backend). */
export interface UserRegisterRequest {
  username: string;
  email: string;
  password: string;
}

/** Modelo de respuesta con la información pública de un usuario.

Attributes:
    id (UUID): Identificador único del usuario.
    username (str): Nombre de usuario único en el sistema.
    email (EmailStr): Correo electrónico del usuario.
    created_at (datetime): Fecha y hora de creación del registro.
    updated_at (Optional[datetime]): Fecha y hora de la última actualización.
    role (UserRole): Rol asignado al usuario dentro del sistema.
    status (UserStatus): Estado actual del usuario. */
export interface UserResponse {
  id: string;
  username: string;
  email: string;
  created_at: string;
  updated_at?: string | null;
  role: UserRole;
  status: UserStatus;
}

/** Tipos de usuarios

Attributes:
    ADMIN (str): "ADMIN", usuario administrador.
    USER (str): "USER", usuario convencional sin privilegios. */
export type UserRole = 'ADMIN' | 'USER';
export const UserRoleValues = {
  ADMIN: 'ADMIN',
  USER: 'USER',
} as const;

/** Estatus o estado del usuario

Attributes:
    ACTIVE (str): "ACTIVE", usuario activo.
    INACTIVE (str): "INACTIVE", usuario desactivado o inactivo.
    BLOCK (str): "BLOCK", usuario bloqueado. */
export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'BLOCK';
export const UserStatusValues = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  BLOCK: 'BLOCK',
} as const;

/** Modelo de edición de un usuario existente.

Attributes:
    username (Optional[str]): Nuevo nombre de usuario único en el sistema.
    email (Optional[EmailStr]): Nuevo correo electrónico del usuario.
    role (Optional[UserRole]): Nuevo rol asignado al usuario.
    status (Optional[UserStatus]): Nuevo estado del usuario.
    updated_at (datetime): Marca de tiempo de la última actualización
        (por defecto, el momento actual en UTC). */
export interface UserUpdate {
  username?: string | null;
  email?: string | null;
  role?: UserRole | null;
  status?: UserStatus | null;
  updated_at?: string;
}

export interface ValidationError {
  loc: (string | number)[];
  msg: string;
  type: string;
  input?: unknown;
  ctx?: Record<string, unknown>;
}
