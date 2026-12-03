<!-- Vista de perfil de usuario que renderiza los componentes de cuenta y contraseña -->
<template>
  <!-- Contenedor principal de la vista de perfil -->
  <div class="space-y-6">
    <!-- Encabezado de la sección de perfil -->
    <header>
      <h1 class="text-xl font-semibold text-slate-100">
        Perfil de usuario
      </h1>
      <p class="mt-1 text-xs text-slate-400">
        Gestiona los datos de tu cuenta y tus credenciales de acceso
      </p>
    </header>

    <!-- Cuadrícula con componentes de edición de perfil y cambio de contraseña -->
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <!-- Componente de información y edición de cuenta -->
      <ProfileForm @profile-updated="$emit('profile-updated', $event)" />

      <!-- Componente de cambio de contraseña -->
      <ChangePasswordForm @password-changed="$emit('password-changed')" />
    </div>
  </div>
</template>

<script lang="ts">
import { ProfileViewLogic } from "./ProfileView.ts";

export default ProfileViewLogic;
</script>
