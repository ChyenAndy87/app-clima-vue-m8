<template>
  <form @submit.prevent="handleLogin">
    <input type="email" v-model="email" placeholder="Email" required />
    <input type="password" v-model="password" placeholder="Contraseña" required />
    <button type="submit">Ingresar</button>
    <p v-if="error" style="color:red">{{ error }}</p>
  </form>
</template>

<script>
import { mapActions } from 'vuex'
import { useRouter } from 'vue-router'

export default {
  data() {
    return {
      email: '',
      password: '',
      error: ''
    }
  },
  setup() {
    const router = useRouter()
    return { router }
  },
  methods: {
    ...mapActions(['login']),
    async handleLogin() {
      const success = await this.login({ email: this.email, password: this.password })
      if (success) {
        this.router.push('/') // redirige a Home si login exitoso
      } else {
        this.error = 'Usuario o contraseña incorrectos'
      }
    }
  }
}
</script>