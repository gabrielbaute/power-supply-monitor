<!-- Vista de inicio de sesión que renderiza LoginForm -->
<template>
  <!-- Tarjeta contenedora de la vista de acceso -->
  <section class="rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
    <!-- Encabezado de la vista -->
    <header class="mb-6">
      <h1 class="text-xl font-semibold text-slate-100">
        Iniciar sesión
      </h1>
      <p class="mt-1 text-xs text-slate-400">
        Accede al panel de monitoreo de suministro eléctrico
      </p>
    </header>

    <!-- Componente de formulario de inicio de sesión -->
    <LoginForm
      @login-success="$emit('login-success', $event)"
      @go-register="$emit('go-register')"
      @go-recovery="$emit('go-recovery')"
    />
  </section>
</template>

<script lang="ts">
import { LoginViewLogic } from "./LoginView.ts";

export default LoginViewLogic;
</script>
