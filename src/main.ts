import { createApp } from 'vue'
import './style/color.css'
import './style/fonts.css'
import './style/layout.css'
import './style/show.css'
import './style/scrollbar.css'
import router from "./router";
import App from './App.vue'
import {initDatabase} from "@/database/init.ts";

await initDatabase();

createApp(App)
    .use(router)
    .mount('#app')
