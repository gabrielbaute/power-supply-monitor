<!-- Layout para vistas públicas de autenticación con contenido centrado y pie de página -->
<template>
  <!-- Contenedor vertical de altura completa que fija el footer al fondo -->
  <div class="flex min-h-screen flex-col bg-slate-950 text-slate-100">
    <!-- Área principal centrada para formularios de inicio de sesión o registro -->
    <main class="flex flex-1 items-center justify-center px-4 py-10">
      <!-- Contenedor acotado donde se inserta el formulario de la vista activa -->
      <div class="w-full max-w-md">
        <slot />
      </div>
    </main>

    <!-- Pie de página común con las versiones del servidor y del frontend -->
    <AppFooter
      :server-version="serverVersion"
      :frontend-version="frontendVersion"
      :is-loading-version="isLoadingVersion"
    />
  </div>
</template>

<script lang="ts">
import { AuthLayoutLogic } from "./AuthLayout.ts";

export default AuthLayoutLogic;
</script>
