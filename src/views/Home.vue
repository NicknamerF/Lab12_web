<script setup>
import { useAppStore } from '@/store/store'
const store = useAppStore()
</script>

<template>
    <div class="page">
        <h1>{{ store.info.title }}</h1>
        <p>{{ store.info.description }}</p>

        <div class="info-block">
            <h2>Стэк</h2>
            <ul>
                <li>Vue 3</li>
                <li>Vue Router</li>
                <li>Pinia</li>
            </ul>
        </div>
        <h4>Автор: Хакимов Камиль 8И41</h4>
    </div>
</template>

<style scoped>

.page {
    text-align: center;
}

.info-block {
    margin-top: 30px;
    padding: 20px;
    background: #f5f5f5;
    border-radius: 8px;
}

ul {
    list-style: none;
    padding: 0;
}

li {
    padding: 10px;
    border-bottom: 1px solid #ddd;
}
</style>