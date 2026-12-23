import { defineStore } from 'pinia'
import { useJogoStore } from './jogo'
import * as api from '../api/api'

const API_URL = 'http://localhost:3000'

export const useUtilizadoresStore = defineStore('utilizadores', {
  state: () => ({
    utilizadorAtivo: null
  }),

  getters: {
    sessaoIniciada: (state) => state.utilizadorAtivo !== null
  },

  actions: {
    async entrar(nomeUtilizador, palavraPasse) {
      const utilizadores = await api.get(API_URL, `utilizadores?nomeUtilizador=${nomeUtilizador}`)
      const utilizador = utilizadores.find(u => u.palavraPasse === palavraPasse)
      if (!utilizador) {
        throw new Error('Nome de utilizador ou palavra-passe incorretos.')
      }
      this.iniciarSessao(utilizador)
    },

    async registar(nomeUtilizador, palavraPasse) {
      const utilizadores = await api.get(API_URL, `utilizadores?nomeUtilizador=${nomeUtilizador}`)
      if (utilizadores.length > 0) {
        throw new Error('Já existe uma conta com esse nome de utilizador.')
      }
      const utilizador = await api.post(API_URL, 'utilizadores', { nomeUtilizador, palavraPasse })
      this.iniciarSessao(utilizador)
    },

    iniciarSessao(utilizador) {
      if (this.utilizadorAtivo && this.utilizadorAtivo.id !== utilizador.id) {
        this.terminarSessao()
      }
      this.utilizadorAtivo = utilizador
    },

    terminarSessao() {
      useJogoStore().$reset()
      this.utilizadorAtivo = null
    }
  }
})
