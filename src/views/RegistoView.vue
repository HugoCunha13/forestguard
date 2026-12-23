<template>
  <Navbar :no-guia="true" @voltar="$router.push({ name: 'home' })" />

  <main class="formulario">
    <form @submit.prevent="registar">
      <h1>Criar conta</h1>

      <label for="nomeUtilizador">Nome de utilizador</label>
      <input id="nomeUtilizador" v-model.trim="nomeUtilizador" type="text" />

      <label for="palavraPasse">Palavra-passe</label>
      <input id="palavraPasse" v-model="palavraPasse" type="password" />

      <label for="confirmacao">Confirmar palavra-passe</label>
      <input id="confirmacao" v-model="confirmacao" type="password" />

      <p v-if="erro" class="erro">{{ erro }}</p>

      <button type="submit">Criar conta</button>

      <p class="alternar">
        Já tens conta?
        <RouterLink :to="{ name: 'login', params: $route.params }">Entrar</RouterLink>
      </p>
    </form>
  </main>
</template>

<script>
import Navbar from '../components/Navbar.vue'
import { useUtilizadoresStore } from '../stores/utilizadores'

export default {
  name: 'RegistoView',

  components: {
    Navbar
  },

  data() {
    return {
      nomeUtilizador: '',
      palavraPasse: '',
      confirmacao: '',
      erro: '',
      utilizadoresStore: useUtilizadoresStore()
    }
  },

  methods: {
    async registar() {
      this.erro = ''
      if (!this.nomeUtilizador || !this.palavraPasse) {
        this.erro = 'Preenche o nome de utilizador e a palavra-passe.'
        return
      }
      if (this.palavraPasse.length < 6) {
        this.erro = 'A palavra-passe tem de ter pelo menos 6 caracteres.'
        return
      }
      if (this.palavraPasse !== this.confirmacao) {
        this.erro = 'As palavras-passe não coincidem.'
        return
      }
      try {
        await this.utilizadoresStore.registar(this.nomeUtilizador, this.palavraPasse)
        if (this.$route.params.destino === 'jogo') {
          this.$router.replace({ name: 'jogo' })
        } else {
          this.$router.replace({ name: 'home' })
        }
      } catch (e) {
        this.erro = e.message
      }
    }
  }
}
</script>
