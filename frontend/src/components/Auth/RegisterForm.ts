/** Lógica del componente de formulario de registro de usuario. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import type { UserResponse } from "../../api/schemas.ts";
import { authService } from "../../services/auth.service.ts";

/** Estado interno del formulario de registro. */
interface RegisterFormState {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  isSubmitting: boolean;
  errorMessage: string;
  successMessage: string;
}

/** Define la validación y envío del componente `RegisterForm`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del componente `RegisterForm`.
 */
export const RegisterFormLogic = defineComponent({
  name: "RegisterForm",
  emits: ["register-success", "go-login"],
  data(): RegisterFormState {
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
    /** Valida la coincidencia de contraseñas y registra al nuevo usuario.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     Promise<void>: Emite `register-success` o muestra el mensaje correspondiente.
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
