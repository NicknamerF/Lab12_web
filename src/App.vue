<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
    <nav class="nav">
        <RouterLink to="/" class="nav-link">Главная</RouterLink>
        <RouterLink to="/api" class="nav-link">API Данные</RouterLink>
        <RouterLink to="/form" class="nav-link">Форма</RouterLink>
    </nav>
  
    <main class="container">
        <RouterView />
    </main>
</template>

<style scoped>
.nav {
    display: flex;
    gap: 20px;
    padding: 20px;
    background: #42b883;
}

.nav-link {
    color: white;
    text-decoration: none;
    font-weight: bold;
}

.container {
    padding: 20px;
    max-width: 800px;
    margin: 0 auto;
}
</style>