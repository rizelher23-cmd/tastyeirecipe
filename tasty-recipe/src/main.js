import { createApp } from "vue";
import App from "./App.vue";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.js";
import "./assets/main.css";
import {createRouter, createWebHistory}
 from 'vue-router'
 import {routes} from './routes'
 const router = createRouter({
   history: createWebHistory(),
   routes,
   scrollBehavior(to, from, savedPosition) {
     return { top: 0 };
   },
 });
 const app = createApp(App);
 app.use(router);
 app.mount("#app");
