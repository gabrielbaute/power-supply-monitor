<!-- Vista de recuperación de contraseña que renderiza PasswordRecoveryForm -->
<template>
  <!-- Tarjeta contenedora de la vista de recuperación -->
  <section class="rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
    <!-- Encabezado de la vista -->
    <header class="mb-5">
      <h1 class="text-xl font-semibold text-slate-100">
        Recuperar contraseña
      </h1>
      <p class="mt-1 text-xs text-slate-400">
        Solicita un token por correo o aplica uno ya recibido
      </p>
    </header>

    <!-- Componente de formulario de recuperación y restablecimiento -->
    <PasswordRecoveryForm
      :initial-token="initialToken"
      @go-login="$emit('go-login')"
    />
  </section>
</template>

<script lang="ts">
import { PasswordRecoveryViewLogic } from "./PasswordRecoveryView.ts";

export default PasswordRecoveryViewLogic;
</script>
