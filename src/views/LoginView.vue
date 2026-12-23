<template>
  <Navbar :no-guia="true" @voltar="$router.push({ name: 'home' })" />

  <main class="formulario">
    <form @submit.prevent="entrar">
      <h1>Entrar</h1>

      <label for="nomeUtilizador">Nome de utilizador</label>
      <input id="nomeUtilizador" v-model.trim="nomeUtilizador" type="text" />

      <label for="palavraPasse">Palavra-passe</label>
      <input id="palavraPasse" v-model="palavraPasse" type="password" />

      <p v-if="erro" class="erro">{{ erro }}</p>

      <button type="submit">Entrar</button>

      <p class="alternar">
        Ainda não tens conta?
        <RouterLink :to="{ name: 'registo', params: $route.params }">Criar conta</RouterLink>
      </p>
    </form>
  </main>
</template>

<script>
import Navbar from '../components/Navbar.vue'
import { useUtilizadoresStore } from '../stores/utilizadores'

export default {
  name: 'LoginView',

  components: {
    Navbar
  },

  data() {
    return {
      nomeUtilizador: '',
      palavraPasse: '',
      erro: '',
      utilizadoresStore: useUtilizadoresStore()
    }
  },

  methods: {
    async entrar() {
      this.erro = ''
      if (!this.nomeUtilizador || !this.palavraPasse) {
        this.erro = 'Preenche o nome de utilizador e a palavra-passe.'
        return
      }
      try {
        await this.utilizadoresStore.entrar(this.nomeUtilizador, this.palavraPasse)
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
