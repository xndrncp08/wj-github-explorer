/**
 * @file main.js
 * @description Apllication entry point
 * Mounts the root vue app, registers the router, and imports styles. 
 */

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'

createApp(App).use(router).mount('#app')
