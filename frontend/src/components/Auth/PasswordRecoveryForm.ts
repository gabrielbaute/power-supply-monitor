/** Lógica del componente de formulario de recuperación y restablecimiento de contraseña. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import { authService } from "../../services/auth.service.ts";

/** Estado interno del formulario de recuperación de contraseña. */
interface PasswordRecoveryFormState {
  mode: "request" | "reset";
  email: string;
  token: string;
  newPassword: string;
  isSubmitting: boolean;
  errorMessage: string;
  statusMessage: string;
}

/** Define la lógica de solicitud y restablecimiento de clave en `PasswordRecoveryForm`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del componente `PasswordRecoveryForm`.
 */
export const PasswordRecoveryFormLogic = defineComponent({
  name: "PasswordRecoveryForm",
  props: {
    initialToken: {
      type: String,
      default: "",
    },
  },
  emits: ["go-login"],
  data(): PasswordRecoveryFormState {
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
    /** Cambia entre solicitar token por correo o restablecer con un token existente.
     *
     * Args:
     *     targetMode ("request" | "reset"): Modo seleccionado.
     *
     * Returns:
     *     void: Actualiza `mode` y limpia mensajes previos.
     */
    switchMode(targetMode: "request" | "reset"): void {
      this.mode = targetMode;
      this.errorMessage = "";
      this.statusMessage = "";
    },

    /** Solicita el enlace o token de recuperación para el correo ingresado.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     Promise<void>: Actualiza `statusMessage` o `errorMessage`.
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

    /** Restablece la contraseña utilizando el token y la nueva clave.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     Promise<void>: Actualiza `statusMessage` o `errorMessage`.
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
