<template>
  <IntroducaoJogo v-if="mostrarIntroducao" @comecar="carregarJogo" />
  <div v-else class="jogo" :key="jogo.mesAtual" :class="{
    resumo: confirmada || setembro,
    'terceiro-ciclo': jogo.cicloAtual === 3,
    'em-pergunta': jogo.perguntaAtual,
    'painel-compacto': !confirmada && jogo.opcoes.length >= 2,
    'quatro-opcoes': jogo.opcoes.length === 4 && !confirmada,
    'tres-opcoes': jogo.opcoes.length === 3 && !confirmada,
    'duas-opcoes': jogo.opcoes.length === 2 && !confirmada
  }">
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
      <section class="paisagem" :class="{
        setembro: setembro,
        confirmado: (confirmada || setembro) && mostrarResultado
      }" aria-labelledby="mes">
        <img class="fundo" :src="imagemFundo" :alt="descricaoFundo" />

        <div class="calendario">
          <small>Serra do Vale <span>/</span> Ciclo 0{{ jogo.cicloAtual }}</small>
          <h1 id="mes">{{ jogo.nomeMes }}</h1>
          <div class="progresso" :aria-label="jogo.mesAtual === 12 ? 'Setembro, 11 decisões concluídas' : 'Mês ' + jogo.mesAtual + ' de 11'" role="img">
            <span v-for="mes in 11" :key="mes" :class="{ ativo: mes <= jogo.mesAtual }"></span>
          </div>
          <button v-if="confirmada || setembro" class="alternar" :aria-expanded="mostrarResultado" @click="alternarResultado">
            {{ textoAlternar }}
          </button>
        </div>

        <template v-if="mostrarResultado">
          <img class="tecnico" :src="imagemPersonagem" alt="" />
          <div class="balao">
            <img v-if="!confirmada && !setembro" src="/personagens/balao.webp" alt="" />
            <strong :class="{ 'etiqueta-compacta': decisao.mes === 2 && fala === decisao.perguntaAposPlantacao }">
              <svg viewBox="0 0 24 24" fill="#ff914c" aria-hidden="true"><path d="M2 22v-3h3v-4H3v-5h3V7h5V5h6V3h5v9h-2v4h-3v2h-7v-2h2v-3h3v-3h2V8h-3v2h-3v2H9v2H7v5H5v3Z" /></svg>
              {{ desfecho ? 'Habitante da região' : decisao.personagem }}
            </strong>
            <small v-if="setembro" class="estado-decisao" :class="desfecho ? jogo.nivelDanos : 'incendio'">
              {{ desfecho ? desfecho.titulo : 'Incêndio em curso' }}
            </small>
            <small v-else-if="emPergunta" class="estado-decisao">Fim do ciclo 0{{ jogo.cicloAtual }}</small>
            <small v-else-if="confirmada" class="estado-decisao">
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle cx="10" cy="10" r="10" fill="currentColor" />
                <path d="m5 10 3.5 3.5L15 7" stroke="#fff5df" stroke-width="2.4" />
              </svg>
              Decisão confirmada
            </small>
            <div v-if="setembro" class="resultado" role="status">
              <p>{{ fala }}</p>
            </div>
            <div v-else-if="emPergunta" class="resultado pergunta-ciclo">
              <template v-if="jogo.respostaAtual">
                <h2 v-if="jogo.respostaAtual.correta" role="status">É isso mesmo! Ganhaste {{ jogo.perguntaAtual.xp }} XP.</h2>
                <h2 v-else role="status">
                  Era a opção {{ letras[jogo.perguntaAtual.respostaCorreta] }} — {{ jogo.perguntaAtual.opcoes[jogo.perguntaAtual.respostaCorreta] }}.
                </h2>
                <p>{{ jogo.perguntaAtual.explicacao }}</p>
              </template>
              <template v-else>
                <div class="cabecalho-pergunta">
                  Pergunta de compreensão
                  <small class="valor-pergunta"><span aria-hidden="true">★</span> {{ jogo.perguntaAtual.xp }} XP</small>
                </div>
                <h2 id="pergunta-ciclo">{{ jogo.perguntaAtual.texto }}</h2>
                <div class="opcoes" role="group" aria-labelledby="pergunta-ciclo">
                  <button v-for="(opcao, indice) in jogo.perguntaAtual.opcoes" :key="indice"
                    :aria-pressed="indiceResposta === indice" @click="indiceResposta = indice">
                    <b>{{ letras[indice] }}</b>{{ opcao }}
                  </button>
                </div>
              </template>
            </div>
            <div v-else-if="confirmada" class="resultado" :class="{ 'fim-ciclo': jogo.perguntaAtual }" role="status">
              <p>{{ fala }}</p>

              <dl>
                <div>
                  <dt><img src="/icones/orcamento.svg" alt="" />Custo</dt>
                  <dd>{{ confirmada.custo }} €</dd>
                </div>
                <div>
                  <dt><img src="/icones/orcamento.svg" alt="" />Saldo</dt>
                  <dd>{{ jogo.orcamento }} €</dd>
                </div>
                <div v-if="plantacaoConfirmada">
                  <dt><img src="/icones/resiliencia.svg" alt="" />Resiliência</dt>
                  <dd v-if="confirmada.resilienciaEmSetembro">+{{ confirmada.resilienciaEmSetembro }} pts <span>em setembro</span></dd>
                  <dd v-else>100 / 100 <span>em setembro</span></dd>
                </div>
                <div v-else-if="confirmada.emergencia">
                  <dt><img src="/icones/emergencia.svg" alt="" />Emergência</dt>
                  <dd>{{ jogo.registoAtual.emergenciaAnterior }} → <b>{{ jogo.recursosEmergencia }}</b></dd>
                </div>
                <div v-else>
                  <dt><img src="/icones/risco.svg" alt="" />Risco</dt>
                  <dd v-if="jogo.registoAtual.riscoAnterior === jogo.riscoIncendio">Sem alteração</dd>
                  <dd v-else>
                    {{ jogo.registoAtual.riscoAnterior }} →
                    <b :class="{ alerta: jogo.riscoIncendio > jogo.registoAtual.riscoAnterior }">{{ jogo.riscoIncendio }}</b>
                  </dd>
                </div>
              </dl>
              <div v-if="jogo.perguntaAtual" class="convite-pergunta">
                <h2>E assim fechamos o {{ jogo.cicloAtual }}.º ciclo!</h2>
                Deixa-me fazer-te uma pergunta sobre as escolhas que fizemos.
              </div>
            </div>
            <h2 v-else aria-live="polite">{{ fala }}</h2>

            <button v-if="setembro || (confirmada && jogo.proximaDecisao)" class="confirmar avancar"
              :disabled="emPergunta && !jogo.respostaAtual && indiceResposta === null" @click="continuar">
              {{ textoAvancar }}
              <svg viewBox="0 0 32 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M1 10h28M21 2l8 8-8 8" />
              </svg>
            </button>
          </div>
        </template>
      </section>

      <section v-if="!setembro && !confirmada" class="decisao" aria-label="Escolhe uma ação">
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
        <button class="confirmar" :disabled="!escolha || escolha.custo > jogo.orcamento" @click="confirmarDecisao">
          Confirmar decisão
          <svg viewBox="0 0 32 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"> <path d="M1 10h28M21 2l8 8-8 8" /></svg>
        </button>
      </section>
    </main>
  </div>
</template>

<script>
import { useJogoStore } from '../stores/jogo'
import IntroducaoJogo from '../components/IntroducaoJogo.vue'

export default {
  name: 'JogoView',
  components: { IntroducaoJogo },

  data() {
    const jogo = useJogoStore()
    return {
      jogo,
      mostrarIntroducao: !jogo.decisaoAtual,
      escolha: null,
      mostrarResultado: true,
      desfecho: null,
      mostrarPergunta: false,
      indiceResposta: null,
      letras: ['A', 'B', 'C', 'D'],
      erro: ''
    }
  },

  computed: {
    decisao() {
      return this.jogo.decisaoAtual
    },

    confirmada() {
      return this.jogo.escolhaConfirmada
    },

    emPergunta() {
      return this.mostrarPergunta || this.jogo.respostaAtual
    },

    textoAlternar() {
      if (this.mostrarResultado) return 'Ver floresta'
      if (this.setembro) return 'Voltar à conversa'
      if (this.mostrarPergunta && !this.jogo.respostaAtual) return 'Voltar à pergunta'
      return 'Ver resultado'
    },

    textoAvancar() {
      if (this.setembro) return this.desfecho ? 'Terminar conversa' : 'Ver o que aconteceu'
      if (this.jogo.perguntaAtual && !this.jogo.respostaAtual) {
        return this.mostrarPergunta ? 'Confirmar resposta' : 'Responder à pergunta'
      }
      return 'Avançar para ' + this.jogo.proximoMes.toLowerCase()
    },

    setembro() {
      return this.jogo.mesAtual === 12
    },

    imagemFundo() {
      if (this.desfecho) return '/fundos/setembro/' + this.jogo.nivelDanos + '.webp'
      return this.jogo.fundoAtual
    },

    descricaoFundo() {
      if (!this.setembro) return 'Floresta da Serra do Vale'
      return this.desfecho ? this.desfecho.titulo : this.decisao.titulo
    },

    imagemPersonagem() {
      if (!this.setembro) return '/personagens/tecnico.webp'
      if (!this.desfecho) return '/personagens/bombeiro.webp'
      if (this.jogo.nivelDanos === 'elevados') return '/personagens/habitante-triste.webp'
      return '/personagens/habitante.webp'
    },

    plantacaoConfirmada() {
      if (!this.confirmada || this.confirmada.acaoId !== 'plantar') return null
      return this.jogo.opcoes.find(opcao => opcao.acaoId === this.confirmada.acaoId)
    },

    fala() {
      if (this.desfecho) return this.desfecho.mensagem
      if (this.setembro) {
        return this.jogo.temReforcos ? this.decisao.comReforcos : this.decisao.pergunta
      }
      if (this.plantacaoConfirmada && this.confirmada.resilienciaEmSetembro) {
        return this.plantacaoConfirmada.mensagem
      }
      if (this.confirmada) return this.confirmada.mensagem

      const plantouNoMesAnterior = this.jogo.historicoDecisoes.some(r =>
        r.mes === this.jogo.mesAtual - 1 && r.escolha.acaoId === 'plantar'
      )

      if (plantouNoMesAnterior && this.decisao.perguntaAposPlantacao) {
        return this.decisao.perguntaAposPlantacao
      }

      return this.decisao.pergunta
    }
  },

  methods: {
    async carregarJogo() {
      this.mostrarIntroducao = false
      this.erro = ''
      try {
        await this.jogo.carregarDecisoes()
      } catch (erro) {
        this.erro = 'Não foi possível carregar as decisões. Verifica a ligação ao servidor.'
      }
    },

    confirmarDecisao() {
      if (!this.escolha || this.confirmada) return
      this.jogo.confirmarDecisao(this.escolha.acaoId)
    },

    alternarResultado() {
      this.mostrarResultado = !this.mostrarResultado
    },

    continuar() {
      if (!this.mostrarResultado) return
      if (this.setembro) {
        if (this.desfecho) this.mostrarResultado = false
        else this.desfecho = this.decisao.desfechos[this.jogo.nivelDanos]
        return
      }
      if (this.jogo.perguntaAtual && !this.jogo.respostaAtual) {
        if (this.mostrarPergunta) this.jogo.registarResposta(this.indiceResposta)
        else this.mostrarPergunta = true
        return
      }
      this.jogo.avancarMes()
      this.mostrarPergunta = false
      this.indiceResposta = null
      this.escolha = null
    }
  }
}
</script>

<style src="../assets/jogo.css"></style>
