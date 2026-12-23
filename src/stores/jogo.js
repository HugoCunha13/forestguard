import { defineStore } from 'pinia'
import decisoes from '../data/decisoes.json'

const meses = [
  'Outubro', 'Novembro', 'Dezembro', 'Janeiro','Fevereiro', 'Março', 'Abril', 'Maio','Junho', 'Julho', 'Agosto', 'Setembro'
]

export const useJogoStore = defineStore('jogo', {
  state: () => ({
    budget: 1800,
    fireRisk: 50,
    ecoResilience: 50,
    emergencyResources: 30,
    xp: 0,
    decisionHistory: [],
    decisaoAtual: decisoes.find(d => d.storyletId === 'S01'),
    currentMonth: 1,
    currentCycle: 1,
    currentLevel: 'Aprendiz'
  }),

  getters: {
    monthName: (state) => meses[state.currentMonth - 1],
    proximoMes: (state) => meses[state.currentMonth],
    escolhaConfirmada: (state) =>
      state.decisionHistory[state.currentMonth - 1],

    proximaDecisao() {
      const escolha = this.escolhaConfirmada
      if (!escolha || !escolha.nextNode) return null

      return decisoes.find(d =>
        d.storyletId === escolha.nextNode &&
        d.conditions.currentMonth === this.currentMonth + 1 &&
        d.choices.length > 0
      )
    }
  },

  actions: {
    confirmarDecisao(opcao) {
      if (!opcao || this.escolhaConfirmada) return
      if (!this.decisaoAtual.choices.includes(opcao)) return

      const efeitos = opcao.effects
      const custo = Math.abs(efeitos.budget || 0)

      if (custo > this.budget) return

      this.budget -= custo

      this.fireRisk = Math.max(
        0, this.fireRisk + (efeitos.fireRisk || 0)
      )

      this.emergencyResources = Math.min(
        100, this.emergencyResources + (efeitos.emergencyResources || 0)
      )

      this.decisionHistory.push(opcao)
    },

    nextMonth() {
      const seguinte = this.proximaDecisao
      if (!seguinte) return

      this.decisaoAtual = seguinte
      this.currentMonth = seguinte.conditions.currentMonth
      this.currentCycle = seguinte.conditions.currentCycle
    }
  }
})