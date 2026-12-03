<!-- Componente raíz de la aplicación Power Supply Monitor -->
<template>
  <!-- Contenedor principal de pantalla completa con tema oscuro base -->
  <div id="psm-app" class="min-h-screen bg-slate-950 text-slate-100">
    <!-- Área temporal de montaje inicial mientras se construyen los layouts y vistas -->
    <main class="mx-auto max-w-6xl px-6 py-8">
      <!-- Encabezado de verificación del núcleo Vue -->
      <header class="border-b border-slate-800 pb-4">
        <h1 class="text-2xl font-semibold tracking-tight text-slate-100">
          Power Supply Monitor
        </h1>
      </header>
    </main>
  </div>
</template>

<script lang="ts">
import { AppLogic } from "./App.ts";

export default AppLogic;
</script>
