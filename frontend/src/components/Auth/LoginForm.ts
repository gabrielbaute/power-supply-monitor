/** Lógica del componente de formulario de inicio de sesión. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import type { Token } from "../../api/schemas.ts";
import { authService } from "../../services/auth.service.ts";

/** Estado interno del formulario de inicio de sesión. */
interface LoginFormState {
  email: string;
  password: string;
  isSubmitting: boolean;
  errorMessage: string;
}

/** Define la lógica de autenticación del componente `LoginForm`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del componente `LoginForm`.
 */
export const LoginFormLogic = defineComponent({
  name: "LoginForm",
  emits: ["login-success", "go-register", "go-recovery"],
  data(): LoginFormState {
    return {
      email: "",
      password: "",
      isSubmitting: false,
      errorMessage: "",
    };
  },
  methods: {
    /** Envía las credenciales al servicio de autenticación y emite el token obtenido.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     Promise<void>: Emite `login-success` o actualiza `errorMessage`.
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
