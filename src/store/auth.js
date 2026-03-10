// src/store/auth.js
import { createStore } from 'vuex'

// Usuarios mock para testing
const users = [
  { id: 1, name: 'Ana', email: 'ana@mail.com', password: '1234', favorites: ['Buenos Aires', 'Madrid'], prefs: { tempUnit: 'C', theme: 'light' } },
  { id: 2, name: 'Luis', email: 'luis@mail.com', password: 'abcd', favorites: ['Paris', 'Londres'], prefs: { tempUnit: 'F', theme: 'dark' } },
]

export default createStore({
  state: {
    user: null,
    isAuthenticated: false,
  },
  mutations: {
    LOGIN(state, user) {
      state.user = user
      state.isAuthenticated = true
    },
    LOGOUT(state) {
      state.user = null
      state.isAuthenticated = false
    },
    UPDATE_PREFS(state, prefs) {
      if(state.user) state.user.prefs = prefs
    },
  },
  actions: {
    login({ commit }, { email, password }) {
      const user = users.find(u => u.email === email && u.password === password)
      if(user) {
        commit('LOGIN', user)
        return true
      }
      return false
    },
    logout({ commit }) {
      commit('LOGOUT')
    },
    updatePrefs({ commit }, prefs) {
      commit('UPDATE_PREFS', prefs)
    }
  },
  getters: {
    user: state => state.user,
    isAuthenticated: state => state.isAuthenticated,
  }
})