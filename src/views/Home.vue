<template>
  <div>
    <h1>Bienvenido a la App de Clima</h1>

    <div v-if="isAuthenticated">
      <h2>Hola, {{ user.name }}!</h2>

      <h3>Mis lugares favoritos:</h3>
      <ul>
        <li v-for="place in user.favorites" :key="place">
          {{ place }} - Clima: {{ getWeather(place) }}
        </li>
      </ul>

      <div style="margin-top: 1em;">
        <input v-model="newPlace" placeholder="Agregar nuevo lugar" />
        <button @click="addFavorite">Agregar</button>
      </div>
    </div>

    <div v-else>
      <p>Inicia sesión para ver tus lugares favoritos y preferencias.</p>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  data() {
    return {
      newPlace: ''
    }
  },
  computed: {
    ...mapGetters(['user', 'isAuthenticated'])
  },
  methods: {
    ...mapActions(['updatePrefs']),
    getWeather(place) {
      // Aquí puedes reemplazar con tu ApiClient.js
      // Por ahora simulamos clima random
      const temp = Math.floor(Math.random() * 35)
      return `${temp}°${this.user.prefs.tempUnit}`
    },
    addFavorite() {
      if(this.newPlace && this.isAuthenticated){
        const updated = [...this.user.favorites, this.newPlace]
        this.updatePrefs({ ...this.user.prefs }) // mantenemos prefs, aunque no cambia
        // Actualizamos los favoritos en el user directamente
        this.user.favorites = updated
        this.newPlace = ''
      }
    }
  }
}
</script>

<style scoped>
h1 { margin-bottom: 1em; }
ul { list-style-type: disc; margin-left: 1.5em; }
input { margin-right: 0.5em; }
</style>