/** Lógica de la vista de solicitud y confirmación de recuperación de contraseña. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import { authService } from "../../services/auth.service.ts";

/** Estado interno del flujo de recuperación y restablecimiento de contraseña. */
interface PasswordRecoveryState {
  mode: "request" | "reset";
  email: string;
  token: string;
  newPassword: string;
  isSubmitting: boolean;
  errorMessage: string;
  statusMessage: string;
}

/** Define la lógica de solicitud de código y restablecimiento de clave en `PasswordRecoveryView`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del componente `PasswordRecoveryView`.
 */
export const PasswordRecoveryViewLogic = defineComponent({
  name: "PasswordRecoveryView",
  props: {
    initialToken: {
      type: String,
      default: "",
    },
  },
  emits: ["go-login"],
  data(): PasswordRecoveryState {
    return {
      mode: this.initialToken ? "reset" : "request",
      email: "",
      token: this.initialToken,
      newPassword: "",
      isSubmitting: false,
      errorMessage: "",
      statusMessage: "",
    };
  },
  methods: {
    /** Cambia entre el formulario de solicitud por correo y el de ingreso de token.
     *
     * Args:
     *     targetMode ("request" | "reset"): Modo activo del formulario.
     *
     * Returns:
     *     void: Actualiza `mode` y limpia mensajes previos.
     */
    switchMode(targetMode: "request" | "reset"): void {
      this.mode = targetMode;
      this.errorMessage = "";
      this.statusMessage = "";
    },

    /** Solicita el envío del enlace o token de recuperación al correo indicado.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     Promise<void>: Muestra la respuesta de confirmación del servidor.
     */
    async handleRequestRecovery(): Promise<void> {
      this.errorMessage = "";
      this.statusMessage = "";
      this.isSubmitting = true;

      try {
        const res = await authService.requestPasswordRecovery(this.email.trim());
        this.statusMessage = res.message;
      } catch (error: unknown) {
        this.errorMessage =
          error instanceof Error ? error.message : "No se pudo procesar la solicitud.";
      } finally {
        this.isSubmitting = false;
      }
    },

    /** Confirma el restablecimiento de contraseña usando el token recibido.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     Promise<void>: Muestra la confirmación del cambio de contraseña.
     */
    async handleResetPassword(): Promise<void> {
      this.errorMessage = "";
      this.statusMessage = "";
      this.isSubmitting = true;

      try {
        const res = await authService.resetPassword({
          token: this.token.trim(),
          new_password: this.newPassword,
        });
        this.statusMessage = res.message;
      } catch (error: unknown) {
        this.errorMessage =
          error instanceof Error ? error.message : "No se pudo restablecer la contraseña.";
      } finally {
        this.isSubmitting = false;
      }
    },
  },
});
