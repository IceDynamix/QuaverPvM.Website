import { createApp } from "vue";
import axios from "axios";
import FloatingVue from "floating-vue";
import "floating-vue/dist/style.css";
import App from "./App.vue";
import config from "./config/config.js";
import store from "@/store/index.js";
import router from "@/router/index.js";
import { toasted } from "@/toast.js";

axios.defaults.baseURL = config.apiUrl;
axios.defaults.withCredentials = true;
axios.defaults.headers.common["Access-Control-Allow-Origin"] = "*";

axios.interceptors.response.use(
    (response) => {
        if (store.state.apiUnreachable) {
            store.commit("setApiUnreachable", false);
        }
        return response;
    },
    (error) => {
        const unreachable = !error.response;
        if (store.state.apiUnreachable !== unreachable) {
            store.commit("setApiUnreachable", unreachable);
        }
        return Promise.reject(error);
    },
);

const app = createApp(App);

app.use(FloatingVue);
app.use(store);
app.use(router);
app.config.globalProperties.$toasted = toasted;

app.mount("#app");
