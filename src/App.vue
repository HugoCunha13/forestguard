<script>
import HomeView from './views/HomeView.vue'

export default {
  components: {
    HomeView
  }
}
</script>

<template>
  <HomeView />
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background-color: #10211b;
  color: #f5f0e2;
  font-family: Arial, sans-serif;
}
@media (min-width: 1001px) {
  #app {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }
}
</style>