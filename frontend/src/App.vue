<!-- Componente raíz de Power Supply Monitor que alterna entre AuthLayout y MainLayout según la ruta -->
<template>
  <!-- Contenedor principal de la aplicación -->
  <div id="psm-app">
    <!-- Layout público de autenticación para login, registro y recuperación de contraseña -->
    <AuthLayout
      v-if="activeLayout === 'auth'"
      :server-version="serverVersion"
      :frontend-version="frontendVersion"
      :is-loading-version="isLoadingVersion"
    >
      <!-- Vista de inicio de sesión -->
      <LoginView
        v-if="activeRoute.name === 'login'"
        @login-success="handleLoginSuccess"
        @go-register="navigateTo('/register')"
        @go-recovery="navigateTo('/password-recovery')"
      />

      <!-- Vista de registro de nueva cuenta -->
      <RegisterView
        v-else-if="activeRoute.name === 'register'"
        @register-success="navigateTo('/login')"
        @go-login="navigateTo('/login')"
      />

      <!-- Vista de recuperación y restablecimiento de contraseña -->
      <PasswordRecoveryView
        v-else
        @go-login="navigateTo('/login')"
      />
    </AuthLayout>

    <!-- Layout principal autenticado con barra superior, menú lateral y pie de página -->
    <MainLayout
      v-else
      :page-title="activeRoute.title"
      :username="currentUsername"
      :active-nav-id="activeRoute.navId ?? ''"
      :server-version="serverVersion"
      :frontend-version="frontendVersion"
      :is-loading-version="isLoadingVersion"
      @logout="handleLogout"
    >
      <!-- Vista de perfil de usuario -->
      <ProfileView
        v-if="activeRoute.name === 'profile'"
        @profile-updated="handleProfileUpdated"
      />

      <!-- Vista dedicada al histórico de eventos -->
      <EventHistoryView v-else-if="activeRoute.name === 'history'" />

      <!-- Vista principal de histórico y métricas de eventos eléctricos -->
      <EventsView v-else />
    </MainLayout>
  </div>
</template>

<script lang="ts">
import { AppLogic } from "./App.ts";

export default AppLogic;
</script>
