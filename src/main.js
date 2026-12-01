import { createSSRApp } from 'vue'
import App from './App.vue'
import './global.css';

createSSRApp(App).mount('#app')
