<!-- Formulario de filtros con selectores visuales de fecha/hora y atajos temporales -->
<template>
  <!-- Tarjeta con rangos rápidos, selectores datetime-local, tipo de falla y límite -->
  <section class="rounded-xl border border-slate-800 bg-slate-900 p-5">
    <!-- Encabezado con título y botones de rango temporal rápido -->
    <header class="mb-4 flex flex-wrap items-center justify-between gap-2">
      <h2 class="text-sm font-semibold text-slate-100">
        Filtros de consulta
      </h2>
      <!-- Atajos rápidos para seleccionar ventanas de tiempo comunes -->
      <div class="flex flex-wrap items-center gap-1.5 text-xs">
        <button
          type="button"
          :disabled="loading"
          class="rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-slate-300 transition-colors hover:border-amber-400/50 hover:text-amber-300 disabled:opacity-50"
          @click="applyQuickRange(0)"
        >
          Hoy
        </button>
        <button
          type="button"
          :disabled="loading"
          class="rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-slate-300 transition-colors hover:border-amber-400/50 hover:text-amber-300 disabled:opacity-50"
          @click="applyQuickRange(7)"
        >
          7 días
        </button>
        <button
          type="button"
          :disabled="loading"
          class="rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-slate-300 transition-colors hover:border-amber-400/50 hover:text-amber-300 disabled:opacity-50"
          @click="applyQuickRange(30)"
        >
          30 días
        </button>
      </div>
    </header>

    <!-- Formulario de parámetros temporales y de filtrado -->
    <form
      :class="[
        'grid grid-cols-1 gap-4 md:grid-cols-2',
        showLimitControl ? 'lg:grid-cols-5' : 'lg:grid-cols-4',
      ]"
      @submit.prevent="handleApply"
    >
      <!-- Selector visual de fecha y hora inicial -->
      <div>
        <label for="filter-start-date" class="block text-xs font-medium text-slate-300">
          Desde
        </label>
        <input
          id="filter-start-date"
          v-model="startLocal"
          type="datetime-local"
          required
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-100 focus:border-amber-400 focus:outline-none [color-scheme:dark]"
        />
      </div>

      <!-- Selector visual de fecha y hora final -->
      <div>
        <label for="filter-end-date" class="block text-xs font-medium text-slate-300">
          Hasta
        </label>
        <input
          id="filter-end-date"
          v-model="endLocal"
          type="datetime-local"
          required
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-100 focus:border-amber-400 focus:outline-none [color-scheme:dark]"
        />
      </div>

      <!-- Selector de tipo de evento eléctrico -->
      <div>
        <label for="filter-event-type" class="block text-xs font-medium text-slate-300">
          Tipo de evento
        </label>
        <select
          id="filter-event-type"
          v-model="eventType"
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
        >
          <option value="">Todos los tipos</option>
          <option
            v-for="opt in eventTypeOptions"
            :key="opt.value"
            :value="opt.value"
          >
            {{ opt.label }}
          </option>
        </select>
      </div>

      <!-- Límite opcional de registros por página -->
      <div v-if="showLimitControl">
        <label for="filter-limit" class="block text-xs font-medium text-slate-300">
          Límite de registros
        </label>
        <input
          id="filter-limit"
          v-model.number="limit"
          type="number"
          min="1"
          max="500"
          class="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
        />
      </div>

      <!-- Botón para ejecutar la consulta -->
      <div class="flex items-end">
        <button
          type="submit"
          :disabled="loading"
          class="w-full rounded-md bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {{ loading ? "Consultando..." : "Consultar" }}
        </button>
      </div>
    </form>
  </section>
</template>

<script lang="ts">
import { EventFiltersFormLogic } from "./EventFiltersForm.ts";

export default EventFiltersFormLogic;
</script>
