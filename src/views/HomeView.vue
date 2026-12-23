<template>
  <Navbar :no-guia="mostrarInstrucoes" @voltar="alternarInstrucoes"/>

  <main>
    <section class="apresentacao">
      <InstrucoesJogo v-if="mostrarInstrucoes" />
      <template v-else>
        <p class="caderno">CADERNO DE CAMPO</p>
        <p class="categoria">SIMULAÇÃO EDUCATIVA</p>

        <h1>Forest<span>Guard</span></h1>

        <p class="descricao">
          Gere uma região florestal de outubro a agosto.
          As tuas decisões ao longo do ano definem
          o impacto do incêndio de setembro.
        </p>
      </template>

      <div class="botoes">
        <button class="comecar" @click="$router.push({ name: 'jogo' })">
            Começar jogo
        </button>

        <button v-if="!mostrarInstrucoes" class="instrucoes" @click="alternarInstrucoes">Como funciona
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 7v14" />
                <path d="M3 3h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6v15h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3H3Z" />
            </svg>
        </button>
      </div>
    </section>
    <img v-if="!mostrarInstrucoes" class="mapa" src="../assets/serra-do-vale.png" alt="Paisagem"/>

    <div v-else class="livro">
        <img src="../assets/livro.png" alt="Livro com paisagem"/>

        <div class="indicadores">
            <p v-for="item in indicadores" :key="item.nome" :title="item.descricao">
                <img :src="item.icone" alt="">
                {{ item.nome }} · {{ item.valor }}
            </p>
        </div>
    </div>
  </main>

  <section v-if="!mostrarInstrucoes" class="resumo" aria-label="Resumo do jogo">
    <div v-for="item in resumo" :key="item.id" class="bloco">
      <b>{{ item.id }}</b>
      <div>
        <small>{{ item.titulo }}</small>
        <h2>{{ item.valor }}</h2>
        <p>{{ item.detalhe }}</p>
      </div>
    </div>
  </section>

  <footer class="rodape">
    <p>
        Serra do Vale /
        {{ mostrarInstrucoes ? 'Guia do jogador' : 'Carta de campo' }}
    </p>

    <p>
        39° 48' N · 08° 12' O |
        Folha {{ mostrarInstrucoes ? '02' : '01' }}
    </p>
  </footer>
</template>

<script>
import Navbar from '../components/Navbar.vue'
import InstrucoesJogo from '../components/InstrucoesJogo.vue'

export default {
  components: {
    Navbar,
    InstrucoesJogo
  },

  data() {
    return {
      mostrarInstrucoes: false,
      indicadores: [
        {
            nome: 'Orçamento',
            valor: '1 800 €',
            descricao: 'Escolhe onde investir. Há sempre uma opção gratuita.',
            icone: '/icones/orcamento.svg',
        },
        {
            nome: 'Risco de incêndio',
            valor: '50/100',
            descricao: 'De maio a agosto, o calor faz subir o risco 5 pontos por mês.',
            icone: '/icones/risco.svg',
        },
        {
            nome: 'Resiliência ecológica',
            valor: '50/100',
            descricao: 'Plantar espécies autóctones reforça a floresta em setembro.',
            icone: '/icones/resiliencia.svg',
        },
        {
            nome: 'Recursos de emergência',
            valor: '30/100',
            descricao: 'Ajudam a reduzir os danos sem alterar o risco de incêndio.',
            icone: '/icones/emergencia.svg',
        }
      ],
      resumo: [
        {
          id: '01',
          titulo: 'Período de gestão',
          valor: 'Outubro a agosto',
          detalhe: '11 decisões mensais'
        },
        {
          id: '02',
          titulo: 'Orçamento inicial',
          valor: '1 800 €',
          detalhe: 'Recursos limitados'
        },
        {
          id: '03',
          titulo: 'Prova final',
          valor: 'Incêndio em setembro',
          detalhe: 'O resultado das tuas escolhas'
        }
      ]
    }
  },

  methods: {
    alternarInstrucoes() {
      this.mostrarInstrucoes = !this.mostrarInstrucoes
    }
  }
}
</script>

<style scoped>
main {
  display: grid;
  grid-template-columns: 45% 55%;
  align-items: center;
}

.apresentacao {
  padding: 3.5vw;
}

.mapa {
  display: block;
  width: 100%;
}

.livro {
  align-self: stretch;
  display: flex;
  flex-direction: column;
  justify-content: center;

  background: repeating-radial-gradient(
    ellipse at 55% 50%,
    transparent 0px,
    transparent 10px,
    rgba(145, 180, 130, 0.12) 11px,
    transparent 12px
  );
}
.livro > img {
  display: block;
  width: 88%;
  max-width: calc(100vh - 200px);
  margin: 0 auto;
}
.indicadores {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  width: 88%;
  max-width: 560px;
  margin: 0 auto 16px;
  padding-top: 14px;
  border-top: 1px solid #40594e;
  color: #c3d2c9;
  font-size: 14px;
}

.indicadores p {
  display: flex;
  align-items: center;
  gap: 8px;
}

.indicadores img {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.categoria {
  font-size: 12px;
  letter-spacing: 3px;
  color: #a5b3aa;
  margin-bottom: 25px;
}

.caderno {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: monospace;
  font-size: 13px;
  letter-spacing: 2px;
  color: #ff8c4c;
  margin-bottom: 60px;
}

.caderno::before {
  content: "";
  width: 30px;
  height: 2px;
  background-color: #ff8c4c;
}



h1 {
  font-family: Georgia, serif;
  font-size: 7vw;
  font-weight: normal;
  letter-spacing: -0.055em;
  line-height: 1.05;
}

span {
  color: #ff8c4c;
  font-style: italic;
}

.descricao {
  font-size: 20px;
  line-height: 1.5;
  margin-top: 25px;
  max-width: 460px;
  color: #c3d2c9;
}

.botoes {
  display: flex;
  gap: 15px;
  margin-top: 35px;
}

button {
  padding: 16px 26px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s;
}

.comecar {
  background-color: #ff8c4c;
  color: #10211b;
  border: none;
}

.comecar:hover {
  background-color: #ffa46d;
}
.comecar::after {
  content: "→";
  margin-left: 12px;
  font-size: 20px;
}
.instrucoes {
  background-color: #192e27;
  color: #f5f0e2;
  border: 1px solid #52645c;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.guia + .botoes {
  margin-top: 20px;
}

.instrucoes:hover, .instrucoes:focus-visible {
  border-color: #ff8c4c;
}

.resumo {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  background: #152923;
  border-block: 1px solid #34463e;
}

.bloco {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 36px 3.5vw;
  color: #b6c7bd;
}

.bloco b {
  padding: 10px;
  border: 1px solid #b66a3b;
  border-radius: 50%;
  font: 13px monospace;
  color: #ff8c4c;
}

.bloco small {
  text-transform: uppercase;
  letter-spacing: 2px;
}

.bloco h2 {
  margin: 8px 0;
  color: #f5f0e2;
  font: 28px Georgia, serif;
}

.rodape {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding: 18px 3.5vw;
  color: #b6c7bd;
  font: 11px monospace;
  letter-spacing: 1px;
  text-transform: uppercase;
}
@media (min-width: 1001px) {
  .mapa {
    height: 0;
    min-height: 100%;
    object-fit: cover;
    mask-image: linear-gradient(to right, transparent, black 25%);
  }
  main {
    flex: 1;
  }

  .botoes button {
    padding: 12px 16px;
  }

  .guia + .botoes {
    margin-top: 8px;
  }
  .apresentacao {
    padding: 8px 3.5vw  ;
  }

  .caderno {
    margin-bottom: 25px;
  }

  .categoria {
    margin-bottom: 15px;
  }

  .descricao {
    margin-top: 15px;
    font-size: 18px;
  }

  .botoes {
    margin-top: 20px;
  }

  .bloco {
    padding: 0 3.5vw;
    margin: 16px 0;
  }

  .bloco + .bloco {
    border-left: 1px solid #40594e;
  }

  .bloco h2 {
    font-size: 24px;
  }

  .rodape {
    padding: 12px 3.5vw;
  }
}
@media (max-width: 1000px) {
  main, .resumo {
    grid-template-columns: 1fr;
  }

  .apresentacao {
    padding: 36px 5vw;
    text-align: center;
  }
.caderno {
  justify-content: center;
  margin-bottom: 25px;
}
  h1 {
    font-size: min(13vw, 80px);
  }

  .descricao {
    font-size: 18px;
    margin-inline: auto;
  }

  .botoes {
    justify-content: center;
  }

  .bloco {
    padding: 18px 5vw;
  }
}

@media (max-width: 480px) {
  .botoes {
    flex-direction: column;
  }
  .indicadores {
    grid-template-columns: 1fr;
  }
}
@media (min-width: 1001px) and (max-width: 1200px) {
  .bloco {
    padding: 0 2vw;
    gap: 12px;
  }

  .bloco h2 {
    font-size: 21px;
  }
  main:has(.livro) {
    grid-template-columns: 1fr 1fr;
  }
}
main + .rodape {
  border-top: 1px solid #34463e;
}
</style>