/** Vista contenedora para el componente de inicio de sesión. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import LoginForm from "../../components/auth/LoginForm.vue";

/** Define la vista `LoginView` reenviando eventos del formulario.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración de la vista `LoginView`.
 */
export const LoginViewLogic = defineComponent({
  name: "LoginView",
  components: {
    LoginForm,
  },
  emits: ["login-success", "go-register", "go-recovery"],
});
