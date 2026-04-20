import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
    state: () => ({
        info: {
            title: 'Моя первая страница',
            description: 'Это SPA приложение на Vue 3'
        },
        
        apiData: null,
        
        formData: {
            firstname: '',
            secondname: ''
        }
    }),
  
    actions: {
    async fetchData() {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/users')
            const result = await response.json()
            this.apiData = result
            console.log('Данные получены:', this.apiData)
        }
        catch (error) {
            console.error('Ошибка загрузки:', error)
        }
    },
    
    // Действие для отправки формы
    async submitForm() {
        const postData = {
            title: this.formData.firstname,
            body: this.formData.secondname,
            userId: 1
    }
      
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                body: JSON.stringify(postData),
                headers: {
                    'Content-type': 'application/json; charset=UTF-8'
                }
            }
            )
            
            const result = await response.json()
            console.log('Отправлено:', result)
            
            alert('Форма отправлена успешно!')
        } 
        
        catch (error) {
            console.error('Ошибка отправки:', error)
        }
    }
  }
})