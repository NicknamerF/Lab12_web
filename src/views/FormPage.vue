<script setup>
import { useAppStore } from '@/store/store'
const store = useAppStore()

function submitForm() {
    store.submitForm()

    store.formData.firstname = ''
    store.formData.secondname = ''
}
</script>

<template>
    <div class="page">
        <h1>Форма обратной связи</h1>
    
        <form @submit.prevent="submitForm" class="form">
            <div class="form-group">
                <label for="firstname">Имя:</label>
                <input type="text" id="firstname"  v-model="store.formData.firstname"
                placeholder="Введите ваше имя"required class="input"/>
            </div>
            
            <div class="form-group">
                <label for="secondname">Фамилия:</label>
                <input type="text" id="secondname" v-model="store.formData.secondname" 
                placeholder="Введите вашу фамилию" required class="input"/>
            </div>
            
            <button type="submit" class="btn">Отправить</button>
        </form>
    </div>
</template>

<style scoped>
.form {
    max-width: 400px;
    margin: 0 auto;
}

.form-group {
    margin-bottom: 20px;
}

label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}

.input {
    width: 100%;
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 16px;
}

.btn {
    width: 100%;
    padding: 12px;
    background: #42b883;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 16px;
    cursor: pointer;
}

.btn:hover {
    background: #369970;
}
</style>