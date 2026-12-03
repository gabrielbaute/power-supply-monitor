/** Lógica de la vista de registro de nuevos usuarios para Power Supply Monitor. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import type { UserResponse } from "../../api/schemas.ts";
import { authService } from "../../services/auth.service.ts";

/** Estado interno del formulario de registro. */
interface RegisterViewState {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  isSubmitting: boolean;
  errorMessage: string;
  successMessage: string;
}

/** Define la lógica y envío del formulario en `RegisterView`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del componente `RegisterView`.
 */
export const RegisterViewLogic = defineComponent({
  name: "RegisterView",
  emits: ["register-success", "go-login"],
  data(): RegisterViewState {
    return {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      isSubmitting: false,
      errorMessage: "",
      successMessage: "",
    };
  },
  methods: {
    /** Valida las contraseñas y registra el usuario mediante `authService`.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     Promise<void>: Emite `register-success` con el usuario creado o muestra error.
     */
    async handleSubmit(): Promise<void> {
      this.errorMessage = "";
      this.successMessage = "";

      if (this.password !== this.confirmPassword) {
        this.errorMessage = "Las contraseñas no coinciden.";
        return;
      }

      this.isSubmitting = true;
      try {
        const user: UserResponse = await authService.register({
          email: this.email.trim(),
          password: this.password,
          full_name: this.fullName.trim() || undefined,
        });
        this.successMessage = "Cuenta creada correctamente. Ya puedes iniciar sesión.";
        this.$emit("register-success", user);
      } catch (error: unknown) {
        this.errorMessage =
          error instanceof Error ? error.message : "No se pudo completar el registro.";
      } finally {
        this.isSubmitting = false;
      }
    },
  },
});
