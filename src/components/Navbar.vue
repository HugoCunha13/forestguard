<template>
  <header>
    <div class="logo">
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#ff8c4c" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
        <circle cx="16" cy="16" r="14" />
        <path d="M22 10 L18 18 L10 22 L14 14 Z" />
      </svg>
      <h2>Forest<span>Guard</span></h2>
      <p>SIMULADOR FLORESTAL</p>
    </div>
    <button v-if="noGuia" class="voltar" @click="$emit('voltar')"><span aria-hidden="true">←</span>
      Voltar ao início
    </button>

    <div v-else-if="utilizadoresStore.sessaoIniciada" class="sessao">
      <span>{{ utilizadoresStore.utilizadorAtivo.nomeUtilizador }}</span>
      <button class="entrar" @click="terminarSessao">Terminar sessão</button>
    </div>

    <button v-else class="entrar" @click="$router.push({ name: 'login' })">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ff8c4c" stroke-width="1.8" aria-hidden="true">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21a8 7 0 0 1 16 0" />
        </svg>
        Entrar
    </button>
  </header>
</template>
<script>
    import { useUtilizadoresStore } from '../stores/utilizadores'

    export default {
        props: {
            noGuia: Boolean
        },

        emits: ['voltar'],

        data() {
            return {
                utilizadoresStore: useUtilizadoresStore()
            }
        },

        methods: {
            terminarSessao() {
                this.utilizadoresStore.terminarSessao()
                this.$router.push({ name: 'home' })
            }
        }
    }
</script>
<style scoped>
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 50px;
  border-bottom: 1px solid #34463e;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

h2 {
  font-family: Georgia, serif;
  font-size: 32px;
}

span {
  color: #ff8c4c;
}

p {
  font-size: 11px;
  letter-spacing: 2px;
  color: #a5b3aa;
}

button {
  background-color: #192e27;
  color: #f5f0e2;
  border: 1px solid #52645c;
  border-radius: 8px;
  padding: 10px 24px;
  font-size: 15px;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 8px;
}
.voltar {
  background-color: transparent;
  border: none;
  color: #c3d2c9;
  font-weight: normal;
  padding: 10px 0;
  cursor: pointer;
  transition: color 0.2s;
}

.voltar:hover {
  color: #ff8c4c;
}
@media (min-width: 1001px) {
  header {
    padding: 12px 3.5vw;
  }
}

.entrar {
  padding: 8px 0;
  background: transparent;
  border: none;
  color: #e2e8de;
  font-weight: normal;
  cursor: pointer;
  transition: color 0.2s;
}

.entrar:hover {
  color: #ff8c4c;
}

.sessao {
  display: flex;
  align-items: center;
  gap: 20px;
}
@media (max-width: 600px) {
  header {
    padding: 16px 5vw;
  }

  h2 {
    font-size: 26px;
  }

  .logo p {
    display: none;
  }
}
@media (max-width: 400px) {
  .logo {
    gap: 6px;
  }

  h2 {
    font-size: 21px;
  }

  button {
    padding: 10px;
  }
}
</style>