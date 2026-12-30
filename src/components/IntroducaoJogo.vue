<template>
  <div class="introducao">
    <header>
      <RouterLink class="marca" to="/" aria-label="Voltar ao início">
        <svg viewBox="0 0 32 32" fill="none" stroke="#ff8c4c" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
          <circle cx="16" cy="16" r="14" />
          <path d="M22 10 L18 18 L10 22 L14 14 Z" />
        </svg>
        <strong>Forest<span>Guard</span></strong>
      </RouterLink>
      <button class="saltar" @click="$emit('comecar')">
        Saltar introdução
        <svg viewBox="0 0 12 20" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true">
          <path d="M2 2l8 8-8 8" />
        </svg>
      </button>
    </header>

    <main>
      <div class="titulo">
        <small>Serra do Vale <span>/</span> 0{{ passo }}</small>
        <h1>{{ titulos[passo - 1] }}</h1>
        <div class="progresso" :aria-label="'Passo ' + passo + ' de ' + titulos.length" role="img">
          <span v-for="numero in titulos.length" :key="numero" :class="{ ativo: numero <= passo }"></span>
        </div>
      </div>

      <img class="tecnico" src="/personagens/proprietario.webp" alt="" />
      <section class="balao">
        <strong class="nome">
          <svg viewBox="0 0 24 24" fill="#ff914c" aria-hidden="true">
            <path d="M2 22v-3h3v-4H3v-5h3V7h5V5h6V3h5v9h-2v4h-3v2h-7v-2h2v-3h3v-3h2V8h-3v2h-3v2H9v2H7v5H5v3Z" />
          </svg>
          Proprietário florestal
        </strong>

        <div aria-live="polite">
          <p v-if="passo === 1">
            Bem-vindo à Serra do Vale! Vou confiar-te a gestão da minha floresta. Cuida bem dela para que toda a aldeia possa passar um verão descansado.
          </p>
          <template v-else-if="passo === 2">
            <p>
              Vou deixar-te <b>1 800 €</b> para os próximos <b>onze meses</b>. Usa-os para proteger a serra dos incêndios. O meu técnico ambiental vai ajudar-te a decidir onde investir.
            </p>
            <div class="periodo">
              Outubro
              <svg viewBox="0 0 80 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M1 10h76M69 2l8 8-8 8" />
              </svg>
              Agosto
            </div>
          </template>
          <template v-else>
            <h2>Os teus indicadores:</h2>
            <ul>
              <li v-for="item in indicadores" :key="item.nome">
                <img :src="item.icone" alt="" />
                <div><b>{{ item.nome }}</b>{{ item.descricao }}</div>
              </li>
            </ul>
          </template>
        </div>

        <button class="avancar" @click="avancar">
          {{ passo === titulos.length ? 'Começar missão' : 'Continuar' }}
          <svg viewBox="0 0 32 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M1 10h28M21 2l8 8-8 8" />
          </svg>
        </button>
      </section>
    </main>
  </div>
</template>

<script>
export default {
  name: 'IntroducaoJogo',
  emits: ['comecar'],

  data() {
    return {
      passo: 1,
      titulos: ['Boas-vindas', 'A tua missão', 'Indicadores'],
      indicadores: [
        { nome: 'Orçamento', descricao: 'Dinheiro disponível para investires.', icone: '/icones/orcamento.svg' },
        { nome: 'Risco', descricao: 'Nível de perigo de incêndio na floresta.', icone: '/icones/risco.svg' },
        { nome: 'Resiliência', descricao: 'Capacidade de recuperação da floresta.', icone: '/icones/resiliencia.svg' },
        { nome: 'Emergência', descricao: 'Capacidade de resposta ao incêndio.', icone: '/icones/emergencia.svg' }
      ]
    }
  },

  methods: {
    avancar() {
      if (this.passo < this.titulos.length) {
        this.passo++
      } else {
        this.$emit('comecar')
      }
    }
  }
}
</script>
