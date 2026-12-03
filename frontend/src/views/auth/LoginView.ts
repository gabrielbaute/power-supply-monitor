/** Lógica de la vista de inicio de sesión para Power Supply Monitor. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import type { Token } from "../../api/schemas.ts";
import { authService } from "../../services/auth.service.ts";

/** Estado interno del formulario de inicio de sesión. */
interface LoginViewState {
  email: string;
  password: string;
  isSubmitting: boolean;
  errorMessage: string;
}

/** Define la lógica, validación y envío del formulario en `LoginView`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del componente `LoginView`.
 */
export const LoginViewLogic = defineComponent({
  name: "LoginView",
  emits: ["login-success", "go-register", "go-recovery"],
  data(): LoginViewState {
    return {
      email: "",
      password: "",
      isSubmitting: false,
      errorMessage: "",
    };
  },
  methods: {
    /** Envía las credenciales al servicio de autenticación y notifica el éxito.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     Promise<void>: Emite `login-success` con el token o registra el error.
     */
    async handleSubmit(): Promise<void> {
      this.errorMessage = "";
      this.isSubmitting = true;

      try {
        const token: Token = await authService.login(this.email.trim(), this.password);
        this.$emit("login-success", token);
      } catch (error: unknown) {
        this.errorMessage =
          error instanceof Error ? error.message : "No se pudo iniciar sesión.";
      } finally {
        this.isSubmitting = false;
      }
    },
  },
});
