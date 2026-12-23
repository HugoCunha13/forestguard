<template>
  <div class="jogo">
    <header class="barra">
      <RouterLink class="marca" to="/" aria-label="Voltar ao início">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#ff8c4c" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
          <circle cx="16" cy="16" r="14" />
          <path d="M22 10 L18 18 L10 22 L14 14 Z" />
        </svg>
        <strong>Forest<span>Guard</span></strong>
      </RouterLink>

      <div class="indicador">
        <img src="/icones/orcamento.svg" alt="" />
        <span><small>Orçamento</small>{{ jogo.budget }} €</span>
      </div>
      <div class="indicador">
        <img src="/icones/risco.svg" alt="" />
        <span><small>Risco</small>{{ jogo.fireRisk }} / 100</span>
      </div>
      <div class="indicador">
        <img src="/icones/resiliencia.svg" alt="" />
        <span><small>Resiliência</small>{{ jogo.ecoResilience }} / 100</span>
      </div>
      <div class="indicador">
        <img src="/icones/emergencia.svg" alt="" />
        <span><small>Emergência</small>{{ jogo.emergencyResources }} / 100</span>
      </div>
      <div class="indicador nivel">
        <b aria-hidden="true">★</b>
        <span><small>{{ jogo.currentLevel }}</small>{{ jogo.xp }} XP</span>
      </div>
    </header>

    <main>
      <section class="paisagem" aria-labelledby="mes">
        <img class="fundo" :src="fundoAtual" alt="Floresta da Serra do Vale" />

        <div class="calendario">
          <small>Serra do Vale <span>/</span> Ciclo 0{{ jogo.currentCycle }}</small>
          <h1 id="mes">{{ jogo.monthName }}</h1>
          <div class="progresso" :aria-label="'Mês ' + jogo.currentMonth + ' de 11'" role="img">
            <span v-for="mes in 11" :key="mes" :class="{ ativo: mes <= jogo.currentMonth }"></span>
          </div>
        </div>

        <img class="tecnico" src="/personagens/tecnico.webp" alt="" />
        <div class="balao">
          <img src="/personagens/balao.webp" alt="" />
          <strong>
            <svg viewBox="0 0 24 24" fill="#ff914c" aria-hidden="true">
              <path d="M2 22v-3h3v-4H3v-5h3V7h5V5h6V3h5v9h-2v4h-3v2h-7v-2h2v-3h3v-3h2V8h-3v2h-3v2H9v2H7v5H5v3Z" />
            </svg>
            {{ decisao.character }}
          </strong>
          <h2 aria-live="polite">{{ fala }}</h2>
        </div>
      </section>

      <section v-if="!jogo.escolhaConfirmada" class="decisao" aria-label="Escolhe uma ação">
        <div class="opcoes">
          <button
            v-for="opcao in decisao.choices"
            :key="opcao.id"
            :aria-pressed="escolha === opcao"
            :disabled="custo(opcao) > jogo.budget"
            @click="escolha = opcao"
          >
            <b>{{ opcao.id.slice(-1) }}</b>
            {{ opcao.label }}
            <span>{{ custo(opcao) }} €</span>
          </button>
        </div>
        <button
          class="confirmar"
          :disabled="!escolha || custo(escolha) > jogo.budget"
          @click="jogo.confirmarDecisao(escolha)"
        >
          Confirmar decisão
          <svg viewBox="0 0 32 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M1 10h28M21 2l8 8-8 8" />
          </svg>
        </button>
      </section>

      <section v-else class="decisao concluida" aria-label="Resultado da decisão">
        <button v-if="jogo.proximaDecisao" class="confirmar" @click="avancarMes">
          Avançar para {{ jogo.proximoMes }}
        </button>
        <div class="resultado" role="status">
          <small>Decisão confirmada</small>
          <h2>{{ jogo.escolhaConfirmada.label }}</h2>
          <p>Gastaste {{ custo(jogo.escolhaConfirmada) }} €. Restam {{ jogo.budget }} €.</p>
        </div>
      </section>
    </main>
  </div>
</template>

<script>
import { useJogoStore } from '../stores/jogo'

export default {
  name: 'JogoView',

  data() {
    return {
      jogo: useJogoStore(),
      escolha: null
    }
  },

  computed: {
    decisao() {
      return this.jogo.decisaoAtual
    },

    fundoAtual() {
      if (this.jogo.escolhaConfirmada) {
        return this.jogo.escolhaConfirmada.background
      }
      return this.decisao.background
    },

    fala() {
      if (this.jogo.escolhaConfirmada) {
        return this.jogo.escolhaConfirmada.feedback
      }
      return this.decisao.text
    }
  },

  methods: {
    custo(opcao) {
      return Math.abs(opcao.effects.budget || 0)
    },

    avancarMes() {
      this.jogo.nextMonth()
      this.escolha = null
    }
  }
}
</script>

<style scoped src="../assets/jogo.css"></style>