<script setup>
import { useAppStore } from '@/store/store'
const store = useAppStore()

function loadData() {
    store.fetchData()
}
</script>

<template>
    <div class="page">
        <h1>Данные с API</h1>

        <button @click="loadData" class="btn">Загрузить данные</button>

        <div v-if="store.apiData" class="data-list">
            <h2>Пользователи:</h2>
            <div v-for="user in store.apiData" :key="user.id" class="user-card">
                <h3>{{ user.name }}</h3>
                <p>Email: {{ user.email }}</p>
                <p>Телефон: {{ user.phone }}</p>
            </div>
        </div>

        <p v-else class="hint">Нажмите кнопку для загрузки данных</p>
    </div>
</template>

<style scoped>
.btn {
    padding: 10px 20px;
    background: #42b883;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    margin-bottom: 20px;
}

.user-card {
    padding: 15px;
    margin: 10px 0;
    background: #f9f9f9;
    border-left: 4px solid #42b883;
    border-radius: 4px;
}

.hint {
    color: #999;
    font-style: italic;
}
</style>