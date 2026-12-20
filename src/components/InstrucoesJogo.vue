<template>
  <div class="guia">
    <p class="categoria">GUIA DO JOGADOR</p>

    <h1>Como funciona</h1>

    <p class="descricao">
      És responsável pela Serra do Vale. O teu objetivo é
      reduzir os danos do incêndio de setembro.
    </p>

    <div class="passo">
      <span>01</span>
      <div>
        <h2>Escolhe onde investir</h2>
        <p>
          Tens 1 800 € para onze decisões, de outubro a agosto.
          Cada mês, escolhe uma ação e confirma o custo.
        </p>
      </div>
    </div>

    <div class="passo">
      <span>02</span>
      <div>
        <h2>Acompanha os três ciclos</h2>
        <p>
          Passa de Aprendiz a Gestor e a Estratega.
          Em janeiro, maio e agosto, cada resposta certa vale 10 XP.
        </p>
      </div>
    </div>

    <div class="passo">
      <span>03</span>
      <div>
        <h2>Prepara a floresta para setembro</h2>
        <p>
          A partir de maio, o risco sobe 5 pontos por mês até agosto.
          No fim, vê como as tuas decisões influenciaram os danos.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.guia {
  max-width: 580px;
  margin: 0 auto;
  text-align: left;
}

.categoria {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: monospace;
  font-size: 13px;
  letter-spacing: 2px;
  color: #ff8c4c;
}

.categoria::before {
  content: "";
  width: 30px;
  height: 2px;
  background-color: #ff8c4c;
}
h1 {
  font: 58px Georgia, serif;
  color: #f5f0e2;
  margin: 16px 0;
}

.descricao {
  font-size: 18px;
  color: #c3d2c9;
  line-height: 1.5;
  margin-bottom: 16px;
}

.passo {
  display: flex;
  gap: 18px;
  padding: 20px 0;
  border-top: 1px solid #40594e;
}

.passo span {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border: 1px solid #a36538;
  border-radius: 50%;
  color: #ff985f;
  font-size: 13px;
}

h2 {
  font: 24px Georgia, serif;
  color: #f5f0e2;
  margin: 0 0 6px;
}

.passo p {
  color: #b3c2b9;
  font-size: 16px;
  line-height: 1.4;
  margin: 0;
}

@media (max-width: 600px) {
  h1 {
    font-size: 40px;
  }

  h2 {
    font-size: 20px;
  }
}
@media (min-width: 1001px) and (max-height: 750px),
       (min-width: 1001px) and (max-width: 1200px) {

  h1 {
    font-size: 44px;
    margin: 8px 0;
  }

  .descricao {
    font-size: 16px;
    line-height: 1.35;
    margin-bottom: 8px;
  }

  .passo {
    padding: 8px 0;
    gap: 12px;
  }

  h2 {
    font-size: 21px;
    margin-bottom: 4px;
  }

  .passo p {
    font-size: 15px;
    line-height: 1.3;
  }
}
</style>