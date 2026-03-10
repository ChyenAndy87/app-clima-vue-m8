<script setup>
import Navbar from './components/Navbar.vue'
</script>

<template>
  <div>
    <!-- Navbar siempre visible -->
    <Navbar />

    <!-- Aquí se renderizan las vistas según la ruta -->
    <router-view />

    <!-- Opcional: mantener logos de Vite y Vue si quieres -->
    <div style="margin-top: 2em;">
      <a href="https://vite.dev" target="_blank">
        <img src="/vite.svg" class="logo" alt="Vite logo" />
      </a>
      <a href="https://vuejs.org/" target="_blank">
        <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
      </a>
    </div>
  </div>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>