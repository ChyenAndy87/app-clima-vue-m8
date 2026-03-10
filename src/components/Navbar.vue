<template>
  <nav>
    <router-link to="/">Home</router-link>
    <router-link v-if="!isAuthenticated" to="/login">Login</router-link>
    <router-link v-if="isAuthenticated" to="/perfil">Perfil</router-link>
    <span v-if="isAuthenticated">Hola, {{ user.name }}</span>
    <button v-if="isAuthenticated" @click="logoutUser">Cerrar sesión</button>
  </nav>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import { useRouter } from 'vue-router'

export default {
  computed: {
    ...mapGetters(['user', 'isAuthenticated'])
  },
  setup() {
    const router = useRouter()
    return { router }
  },
  methods: {
    ...mapActions(['logout']),
    logoutUser() {
      this.logout()
      this.router.push('/login') // redirige a login al cerrar sesión
    }
  }
}
</script>

<style scoped>
nav {
  display: flex;
  gap: 15px;
  align-items: center;
  margin-bottom: 20px;
}
</style>