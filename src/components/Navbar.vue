<template>
  <header>
    <div class="logo">
      <h2>Forest<span>Guard</span></h2>
      <p>SIMULADOR FLORESTAL</p>
    </div>

    <button disabled>Login</button>
  </header>
</template>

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
  gap: 25px;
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
  background: none;
  border: none;
  color: #a5b3aa;
  font-size: 14px;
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
</style>