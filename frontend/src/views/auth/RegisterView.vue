<!-- Vista de registro de cuenta que renderiza RegisterForm -->
<template>
  <!-- Tarjeta contenedora de la vista de registro -->
  <section class="rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
    <!-- Encabezado de la vista -->
    <header class="mb-6">
      <h1 class="text-xl font-semibold text-slate-100">
        Crear cuenta
      </h1>
      <p class="mt-1 text-xs text-slate-400">
        Registra tus credenciales para acceder al monitor eléctrico
      </p>
    </header>

    <!-- Componente de formulario de registro -->
    <RegisterForm
      @register-success="$emit('register-success', $event)"
      @go-login="$emit('go-login')"
    />
  </section>
</template>

<script lang="ts">
import { RegisterViewLogic } from "./RegisterView.ts";

export default RegisterViewLogic;
</script>
