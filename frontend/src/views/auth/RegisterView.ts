/** Vista contenedora para el componente de registro de usuario. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import RegisterForm from "../../components/Auth/RegisterForm.vue";

/** Define la vista `RegisterView` reenviando eventos del formulario.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración de la vista `RegisterView`.
 */
export const RegisterViewLogic = defineComponent({
  name: "RegisterView",
  components: {
    RegisterForm,
  },
  emits: ["register-success", "go-login"],
});
