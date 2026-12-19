<template>
  <Navbar />

  <main>
    <section class="apresentacao">
      <p class="categoria">SIMULAÇÃO EDUCATIVA</p>

      <h1>Forest<span>Guard</span></h1>

      <p class="descricao">
        Gere uma região florestal de outubro a agosto.
        As tuas decisões ao longo do ano definem
        o impacto do incêndio de setembro.
      </p>

      <div class="botoes">
        <button class="comecar">Começar jogo</button>
        <button class="instrucoes">Ver instruções</button>
      </div>
    </section>
    <img class="mapa" src="../assets/serra-do-vale.svg" alt="Mapa da Serra do Vale" />
  </main>

  <section class="resumo" aria-label="Resumo do jogo">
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
    <p>Serra do Vale / Carta de campo</p>
    <p>39° 48' N · 08° 12' O</p>
  </footer>
</template>

<script>
import Navbar from '../components/Navbar.vue'

export default {
  components: {
    Navbar
  },

  data() {
    return {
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

.categoria {
  font-size: 12px;
  letter-spacing: 3px;
  color: #a5b3aa;
  margin-bottom: 25px;
}

h1 {
  font-family: Georgia, serif;
  font-size: 6vw;
  letter-spacing: -0.05em;
}

span {
  color: #ff8c4c;
  font-style: italic;
}

.descricao {
  font-size: 21px;
  line-height: 1.5;
  margin-top: 25px;
  max-width: 440px;
}

.botoes {
  display: flex;
  gap: 15px;
  margin-top: 35px;
}

button {
  padding: 18px 26px;
  border-radius: 10px;
  font-size: 16px;
  cursor: pointer;
}

.comecar {
  background-color: #ff8c4c;
  color: #10211b;
  border: none;
}

.instrucoes {
  background-color: #192e27;
  color: #f5f0e2;
  border: 1px solid #52645c;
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
  border: 1px solid #60766b;
  border-radius: 50%;
  font: 13px monospace;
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

@media (max-width: 1000px) {
  main, .resumo {
    grid-template-columns: 1fr;
  }

  .apresentacao {
    padding: 36px 5vw;
    text-align: center;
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
}
</style>