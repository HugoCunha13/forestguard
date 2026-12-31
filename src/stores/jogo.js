import { defineStore } from 'pinia'
import * as api from '../api/api.js'

const API_URL = 'http://localhost:3000'
const meses = [
  'Outubro', 'Novembro', 'Dezembro', 'Janeiro', 'Fevereiro', 'Março','Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro'
]

const terrenos = ['limpo', 'mato-baixo', 'mato', 'mato-denso']

function riscoAoEntrar(mes, risco) {
  if (mes >= 8 && mes <= 11) return Math.min(100, risco + 5)
  return risco
}

function pontos(valor) {
  return valor === 1 ? '1 ponto' : valor + ' pontos'
}

function descreverAlteracao(indicador, diferenca) {
  if (diferenca > 0) return indicador + ' subiu ' + pontos(diferenca) + '.'
  if (diferenca < 0) return indicador + ' desceu ' + pontos(-diferenca) + '.'
  return indicador + ' ficou igual.'
}

export const useJogoStore = defineStore('jogo', {
  state: () => ({
    orcamento: 1800,
    riscoIncendio: 50,
    resilienciaEcologica: 50,
    recursosEmergencia: 30,
    pontosExperiencia: 0,
    nivelAtual: 'Aprendiz',
    mesAtual: 1,
    cicloAtual: 1,
    terreno: 'mato',
    acoes: [],
    perguntas: [],
    decisoes: [],
    decisaoAtual: null,
    historicoDecisoes: [],
    perguntasRespondidas: []
  }),

  getters: {
    nomeMes: (state) => meses[state.mesAtual - 1],
    proximoMes: (state) => meses[state.mesAtual],

    opcoes() {
      if (!this.decisaoAtual) return []
      return this.decisaoAtual.opcoes.map(opcao => {
        const acao = this.acoes.find(a => a.id === opcao.acaoId)
        return { ...acao, ...opcao }
      })
    },

    registoAtual() {
      return this.historicoDecisoes.find(r => r.mes === this.mesAtual)
    },

    escolhaConfirmada() {
      return this.registoAtual ? this.registoAtual.escolha : null
    },

    perguntaAtual() {
      if (!this.escolhaConfirmada) return null
      const id = this.decisaoAtual.perguntas[0]
      return this.perguntas.find(p => p.id === id) || null
    },

    respostaAtual() {
      if (!this.perguntaAtual) return null
      return this.perguntasRespondidas.find(r => r.perguntaId === this.perguntaAtual.id)
    },

    proximaDecisao() {
      if (!this.escolhaConfirmada) return null

      const destino = this.escolhaConfirmada.proximaDecisaoId

      return this.decisoes.find(d =>
        d.id === destino && d.mes === this.mesAtual + 1
      )
    },

    resilienciaPendente() {
      return this.historicoDecisoes.reduce((total, r) =>
        total + (r.escolha.resilienciaEmSetembro || 0), 0)
    },

    indiceDanos() {
      const resistencia = 0.7 * this.resilienciaEcologica / 100
      const resposta = 0.7 * this.recursosEmergencia / 100
      return this.riscoIncendio * (1 - resistencia) * (1 - resposta)
    },

    nivelDanos() {
      if (this.indiceDanos === 0) return 'sem-danos'
      if (this.indiceDanos < 5) return 'reduzidos'
      if (this.indiceDanos < 10) return 'moderados'
      return 'elevados'
    },

    temReforcos: (state) => state.recursosEmergencia > 30,

    fundoAtual() {
      if (!this.decisaoAtual) return ''

      if (this.decisaoAtual.estacao === 'setembro') return '/fundos/setembro/incendio.webp'

      let fundo = this.terreno
      if (this.escolhaConfirmada && this.escolhaConfirmada.acaoId === 'limparParcial') {
        fundo = this.terreno === 'limpo' ? 'limpo-parcial' : 'mato-baixo-parcial'
      }
      const plantouAntes = this.historicoDecisoes.some(r =>
        r.mes < this.mesAtual && r.escolha.acaoId === 'plantar'
      )

      if (this.escolhaConfirmada && this.escolhaConfirmada.acaoId === 'plantar') {
        fundo += plantouAntes ? '-mista' : '-plantacao'
      } 
      else if (plantouAntes) {
        fundo += '-jovens'
      }

      if (this.historicoDecisoes.some(r => r.escolha.acaoId === 'prevenir')) {
        fundo += '-prevencao'
      }
      if (this.temReforcos)
        fundo += '-emergencia'
      return `/fundos/${this.decisaoAtual.estacao}/${fundo}.webp`
    }
  },

  actions: {
    async carregarDecisoes() {
      if (this.decisaoAtual) return

      const acoes = await api.get(API_URL, 'acoes')
      const perguntas = await api.get(API_URL, 'perguntas')
      const decisoes = await api.get(API_URL, 'decisoes')
      const inicial = decisoes.find(d => d.id === 'S01')

      if (!inicial || !inicial.opcoes.length || decisoes.some(d =>
        d.opcoes.some(opcao => !acoes.find(a => a.id === opcao.acaoId)) ||
        d.perguntas.some(id => !perguntas.find(p => p.id === id))
      )) {
        throw new Error('Decisões incompletas.')
      }

      this.acoes = acoes
      this.perguntas = perguntas
      this.decisoes = decisoes
      this.decisaoAtual = inicial
    },

    confirmarDecisao(acaoId) {
      if (this.escolhaConfirmada) return

      const escolha = this.opcoes.find(opcao => opcao.acaoId === acaoId)
      if (!escolha || !(escolha.custo >= 0 && escolha.custo <= this.orcamento)) return

      const novoRisco = Math.max(0, Math.min(100, this.riscoIncendio + (escolha.risco || 0)))
      const novaEmergencia = Math.max(0, Math.min(100, this.recursosEmergencia + (escolha.emergencia || 0)))

      let mensagem = escolha.mensagem
      if (escolha.risco || escolha.acaoId === 'adiar' || escolha.acaoId === 'limpar') {
        mensagem += ' ' + descreverAlteracao('O risco de incêndio', novoRisco - this.riscoIncendio)
      }
      if (escolha.emergencia) {
        mensagem += ' ' + descreverAlteracao('A nossa capacidade de resposta', novaEmergencia - this.recursosEmergencia)
      }
      const escolhaRegistada = { ...escolha, mensagem }
      if (escolha.resilienciaEmSetembro) {
        const margem = Math.max(0, 100 - this.resilienciaEcologica - this.resilienciaPendente)
        const ganho = Math.min(escolha.resilienciaEmSetembro, margem)
        escolhaRegistada.resilienciaEmSetembro = ganho
        if (ganho > 0) {
          escolhaRegistada.mensagem += ' Em setembro, a resiliência vai aumentar ' + pontos(ganho) + '.'
        } else {
          escolhaRegistada.mensagem = 'Já plantámos mais umas árvores! Em setembro, a resiliência chega aos 100 pontos.'
        }
      }

      if (this.mesAtual === 1) {
        escolhaRegistada.proximaDecisaoId = novaEmergencia >= 50 ? 'S03' : 'S02'
      } else if (this.mesAtual === 7) {
        escolhaRegistada.proximaDecisaoId = riscoAoEntrar(8, novoRisco) >= 40 ? 'S09' : 'S10'
      }
      this.historicoDecisoes.push({
        mes: this.mesAtual,
        nomeMes: this.nomeMes,
        decisaoId: this.decisaoAtual.id,
        orcamentoAnterior: this.orcamento,
        riscoAnterior: this.riscoIncendio,
        emergenciaAnterior: this.recursosEmergencia,
        opcoes: this.opcoes,
        bloqueadas: this.opcoes.filter(opcao => opcao.custo > this.orcamento),
        escolha: escolhaRegistada
      })

      this.orcamento -= escolha.custo
      this.riscoIncendio = novoRisco
      this.recursosEmergencia = novaEmergencia
      if (escolha.terreno) this.terreno = escolha.terreno
      if (escolha.crescimentoMato) {
        const indice = terrenos.indexOf(this.terreno) + escolha.crescimentoMato
        this.terreno = terrenos[Math.min(indice, terrenos.length - 1)]
      }
    },

    registarResposta(indice) {
      const pergunta = this.perguntaAtual
      if (!pergunta || this.respostaAtual || !pergunta.opcoes[indice]) return

      const correta = indice === pergunta.respostaCorreta
      this.perguntasRespondidas.push({ perguntaId: pergunta.id, indice, correta })
      if (correta) this.pontosExperiencia += pergunta.xp
    },

    avancarMes() {
      const seguinte = this.proximaDecisao
      if (!seguinte || (this.perguntaAtual && !this.respostaAtual)) return

      this.riscoIncendio = riscoAoEntrar(seguinte.mes, this.riscoIncendio)
      if (seguinte.mes === 12) {
        this.resilienciaEcologica = Math.min(100, this.resilienciaEcologica + this.resilienciaPendente)
      }
      this.decisaoAtual = seguinte
      this.mesAtual = seguinte.mes
      this.cicloAtual = seguinte.ciclo
      if (this.cicloAtual === 2) this.nivelAtual = 'Gestor'
      if (this.cicloAtual === 3) this.nivelAtual = 'Estratega'
    }
  }
})
