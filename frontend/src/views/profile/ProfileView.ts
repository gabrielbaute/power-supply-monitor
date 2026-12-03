/** Vista contenedora del perfil de usuario que renderiza ProfileForm y ChangePasswordForm. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import ChangePasswordForm from "../../components/Profile/ChangePasswordForm.vue";
import ProfileForm from "../../components/Profile/ProfileForm.vue";

/** Define la vista `ProfileView` reenviando eventos de sus componentes hijos.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración de la vista `ProfileView`.
 */
export const ProfileViewLogic = defineComponent({
  name: "ProfileView",
  components: {
    ProfileForm,
    ChangePasswordForm,
  },
  emits: ["profile-updated", "password-changed"],
});
