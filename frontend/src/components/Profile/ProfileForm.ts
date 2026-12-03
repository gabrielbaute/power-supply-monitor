/** Lógica del componente de consulta y edición del perfil del usuario autenticado. */

import { defineComponent } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import type { UserResponse, UserUpdate } from "../../api/schemas.ts";
import { userService } from "../../services/user.service.ts";

/** Estado interno del formulario de perfil de usuario. */
interface ProfileFormState {
  profile: UserResponse | null;
  username: string;
  email: string;
  isLoading: boolean;
  isSaving: boolean;
  errorMessage: string;
  successMessage: string;
}

/** Define la carga y actualización de datos de cuenta en `ProfileForm`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     ReturnType<typeof defineComponent>: Configuración del componente `ProfileForm`.
 */
export const ProfileFormLogic = defineComponent({
  name: "ProfileForm",
  emits: ["profile-updated"],
  data(): ProfileFormState {
    return {
      profile: null,
      username: "",
      email: "",
      isLoading: false,
      isSaving: false,
      errorMessage: "",
      successMessage: "",
    };
  },
  mounted(): void {
    void this.loadProfile();
  },
  methods: {
    /** Carga los datos del usuario autenticado desde `userService.getProfile`.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     Promise<void>: Pobla el formulario o registra el error ocurrido.
     */
    async loadProfile(): Promise<void> {
      this.errorMessage = "";
      this.isLoading = true;

      try {
        const currentUser: UserResponse = await userService.getProfile();
        this.profile = currentUser;
        this.username = currentUser.username;
        this.email = currentUser.email;
        this.$emit("profile-updated", currentUser);
      } catch (error: unknown) {
        this.errorMessage =
          error instanceof Error ? error.message : "No se pudo cargar el perfil de usuario.";
      } finally {
        this.isLoading = false;
      }
    },

    /** Envía los cambios de `username` y `email` mediante `userService.updateProfile`.
     *
     * Args:
     *     Ninguno.
     *
     * Returns:
     *     Promise<void>: Actualiza el perfil local y emite `profile-updated`.
     */
    async handleSubmit(): Promise<void> {
      this.errorMessage = "";
      this.successMessage = "";
      this.isSaving = true;

      const payload: UserUpdate = {
        username: this.username.trim(),
        email: this.email.trim(),
      };

      try {
        const updatedUser: UserResponse = await userService.updateProfile(payload);
        this.profile = updatedUser;
        this.username = updatedUser.username;
        this.email = updatedUser.email;
        this.successMessage = "Perfil actualizado correctamente.";
        this.$emit("profile-updated", updatedUser);
      } catch (error: unknown) {
        this.errorMessage =
          error instanceof Error ? error.message : "No se pudo actualizar el perfil.";
      } finally {
        this.isSaving = false;
      }
    },
  },
});
