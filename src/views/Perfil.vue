<template>
  <div>
    <h2>Perfil de {{ user.name }}</h2>
    <h3>Mis lugares favoritos</h3>
    <ul>
      <li v-for="place in user.favorites" :key="place">{{ place }}</li>
    </ul>
    <h3>Preferencias</h3>
    <p>Unidad de temperatura: {{ user.prefs.tempUnit }}</p>
    <p>Tema: {{ user.prefs.theme }}</p>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  computed: {
    ...mapGetters(['user'])
  }
}
</script>