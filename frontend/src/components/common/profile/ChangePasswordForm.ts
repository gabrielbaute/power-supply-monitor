/** Lógica del componente de cambio de contraseña del usuario autenticado. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import type { PasswordChange } from "../../api/schemas.ts";
import { userService } from "../../services/user.service.ts";

/** Estado interno del formulario de cambio de contraseña. */
interface ChangePasswordFormState {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
  isSubmitting: boolean;
  errorMessage: string;
  successMessage: string;
}

/** Define la validación y envío del cambio de clave en `ChangePasswordForm`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del componente `ChangePasswordForm`.
 */
export const ChangePasswordFormLogic = defineComponent({
  name: "ChangePasswordForm",
  emits: ["password-changed"],
  data(): ChangePasswordFormState {
    return {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
      isSubmitting: false,
      errorMessage: "",
      successMessage: "",
    };
  },
  methods: {
    /** Valida las nuevas contraseñas y ejecuta `userService.changePassword`.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     Promise<void>: Limpia los campos al tener éxito o muestra error.
     */
    async handleSubmit(): Promise<void> {
      this.errorMessage = "";
      this.successMessage = "";

      if (this.newPassword !== this.confirmNewPassword) {
        this.errorMessage = "La nueva contraseña y su confirmación no coinciden.";
        return;
      }

      this.isSubmitting = true;
      const payload: PasswordChange = {
        current_password: this.currentPassword,
        new_password: this.newPassword,
      };

      try {
        const res = await userService.changePassword(payload);
        this.currentPassword = "";
        this.newPassword = "";
        this.confirmNewPassword = "";
        this.successMessage = res.message || "Contraseña actualizada correctamente.";
        this.$emit("password-changed");
      } catch (error: unknown) {
        this.errorMessage =
          error instanceof Error ? error.message : "No se pudo cambiar la contraseña.";
      } finally {
        this.isSubmitting = false;
      }
    },
  },
});
