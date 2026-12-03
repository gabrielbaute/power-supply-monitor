/** Vista contenedora para el componente de recuperación de contraseña. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import PasswordRecoveryForm from "../../components/Auth/PasswordRecoveryForm.vue";

/** Define la vista `PasswordRecoveryView` que monta `PasswordRecoveryForm`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración de la vista `PasswordRecoveryView`.
 */
export const PasswordRecoveryViewLogic = defineComponent({
  name: "PasswordRecoveryView",
  components: {
    PasswordRecoveryForm,
  },
  props: {
    initialToken: {
      type: String,
      default: "",
    },
  },
  emits: ["go-login"],
});
