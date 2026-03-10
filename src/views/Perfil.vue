<template>
  <div>
    <h2>Perfil de {{ user.name }}</h2>

    <h3>Mis lugares favoritos</h3>
    <ul>
      <li v-for="place in weatherData" :key="place.nombre">
        <strong>{{ place.nombre }}:</strong>
        <span v-if="place.clima">
          {{ place.clima }}, {{ place.temperatura }}°{{ user.prefs.tempUnit }}
        </span>
        <span v-else>Cargando...</span>
      </li>
    </ul>

    <h3>Preferencias</h3>
    <p>Unidad de temperatura: {{ user.prefs.tempUnit }}</p>
    <p>Tema: {{ user.prefs.theme }}</p>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import ApiClient from '../data/ApiClient'

export default {
  data() {
    return {
      weatherData: []
    }
  },
  computed: {
    ...mapGetters(['user'])
  },
  async mounted() {
    const api = new ApiClient()
    this.weatherData = await Promise.all(
      this.user.favorites.map(async ciudad => {
        const clima = await api.getWeather(ciudad)
        return { nombre: ciudad, ...clima }
      })
    )
  }
}
</script>