<template>
  <div class="jogo" :key="jogo.mesAtual" :class="{ resumo: confirmada || entrada }">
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
        <span><small>Orçamento</small>{{ jogo.orcamento }} €</span>
      </div>
      <div class="indicador">
        <img src="/icones/risco.svg" alt="" />
        <span><small>Risco</small>{{ jogo.riscoIncendio }} / 100</span>
      </div>
      <div class="indicador">
        <img src="/icones/resiliencia.svg" alt="" />
        <span><small>Resiliência</small>{{ jogo.resilienciaEcologica }} / 100</span>
      </div>
      <div class="indicador">
        <img src="/icones/emergencia.svg" alt="" />
        <span><small>Emergência</small>{{ jogo.recursosEmergencia }} / 100</span>
      </div>
      <div class="indicador nivel">
        <b aria-hidden="true">★</b>
        <span><small>{{ jogo.nivelAtual }}</small>{{ jogo.pontosExperiencia }} XP</span>
      </div>
    </header>

    <main v-if="erro" class="decisao">
      <p role="alert">{{ erro }}</p>
      <button class="confirmar" @click="carregarJogo">Tentar novamente</button>
    </main>
    <p v-else-if="!decisao" role="status">A carregar as decisões…</p>
    <main v-else>
      <section class="paisagem" :class="{ confirmado: confirmada }" aria-labelledby="mes">
        <img class="fundo" :src="jogo.fundoAtual" alt="Floresta da Serra do Vale" />

        <div class="calendario">
          <small>Serra do Vale <span>/</span> Ciclo 0{{ jogo.cicloAtual }}</small>
          <h1 id="mes">{{ jogo.nomeMes }}</h1>
          <div class="progresso" :aria-label="'Mês ' + jogo.mesAtual + ' de 11'" role="img">
            <span v-for="mes in 11" :key="mes" :class="{ ativo: mes <= jogo.mesAtual }"></span>
          </div>
        </div>

        <template v-if="!entrada">
          <img class="tecnico" src="/personagens/tecnico.webp" alt="" />
          <div class="balao">
            <img src="/personagens/balao.webp" alt="" />
            <strong>
              <svg viewBox="0 0 24 24" fill="#ff914c" aria-hidden="true"><path d="M2 22v-3h3v-4H3v-5h3V7h5V5h6V3h5v9h-2v4h-3v2h-7v-2h2v-3h3v-3h2V8h-3v2h-3v2H9v2H7v5H5v3Z" /></svg>
              {{ decisao.personagem }}
            </strong>
            <h2 aria-live="polite">{{ fala }}</h2>
          </div>
        </template>
      </section>

      <section v-if="!entrada && !confirmada" class="decisao" aria-label="Escolhe uma ação">
        <div class="opcoes">
          <button v-for="(opcao, indice) in jogo.opcoes" :key="opcao.acaoId" :aria-pressed="escolha !== null && escolha.acaoId === opcao.acaoId" :disabled="opcao.custo > jogo.orcamento" @click="escolha = opcao">
            <b>{{ letras[indice] }}</b>
            {{ opcao.nome }}
            <span>
              {{ opcao.custo }} €
              <small v-if="opcao.custo > jogo.orcamento">Orçamento insuficiente</small>
            </span>
          </button>
        </div>
        <button class="confirmar" :disabled="!escolha || escolha.custo > jogo.orcamento" @click="jogo.confirmarDecisao(escolha.acaoId)">
          Confirmar decisão
          <svg viewBox="0 0 32 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"> <path d="M1 10h28M21 2l8 8-8 8" /></svg>
        </button>
      </section>

      <section v-else-if="confirmada" class="decisao concluida" aria-label="Resultado da decisão">
        <div class="resultado" role="status">
          <small>
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="10" cy="10" r="10" fill="currentColor" />
              <path d="m5 10 3.5 3.5L15 7" stroke="#10251e" stroke-width="2.4" />
            </svg>
            Decisão confirmada
          </small>
          <h2>{{ confirmada.nome }}</h2>
          <p class="mensagem">{{ fala }}</p>
          <p class="contas">
            <img src="/icones/orcamento.svg" alt="" />
            Custo <b>{{ confirmada.custo }} €</b>
            <span>Saldo <b>{{ jogo.orcamento }} €</b></span>
          </p>
        </div>

        <div class="impacto">
          <template v-if="confirmada.resilienciaEmSetembro">
            <img src="/icones/resiliencia.svg" alt="" />
            <span>Resiliência em setembro</span>
            <strong>Até +{{ confirmada.resilienciaEmSetembro }} pontos</strong>
          </template>
          <template v-else-if="confirmada.emergencia">
            <img src="/icones/emergencia.svg" alt="" />
            <span>Meios de emergência</span>
            <strong>{{ jogo.registoAtual.emergenciaAnterior }} → <b>{{ jogo.recursosEmergencia }}</b></strong>
          </template>
          <template v-else>
            <img src="/icones/risco.svg" alt="" />
            <span>Risco de incêndio</span>
            <strong v-if="jogo.registoAtual.riscoAnterior === jogo.riscoIncendio">Sem alteração</strong>
            <strong v-else>{{ jogo.registoAtual.riscoAnterior }} → <b>{{ jogo.riscoIncendio }}</b></strong>
          </template>
        </div>

        <button v-if="jogo.proximaDecisao" class="confirmar avancar" @click="avancarMes">
          Avançar para {{ jogo.proximoMes.toLowerCase() }}
          <svg viewBox="0 0 32 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M1 10h28M21 2l8 8-8 8" />
          </svg>
        </button>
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
      escolha: null,
      letras: ['A', 'B', 'C', 'D'],
      erro: ''
    }
  },

  created() {
    this.carregarJogo()
  },

  computed: {
    decisao() {
      return this.jogo.decisaoAtual
    },

    confirmada() {
      return this.jogo.escolhaConfirmada
    },

    entrada() {
      return this.decisao && !this.jogo.opcoes.length
    },

    fala() {
      return this.confirmada ? this.confirmada.mensagem : this.decisao.pergunta
    }
  },

  methods: {
    async carregarJogo() {
      this.erro = ''
      try {
        await this.jogo.carregarDecisoes()
      } catch (erro) {
        this.erro = 'Não foi possível carregar as decisões. Verifica a ligação ao servidor.'
      }
    },

    avancarMes() {
      this.jogo.avancarMes()
      this.escolha = null
    }
  }
}
</script>

<style scoped src="../assets/jogo.css"></style>
