import { createPinia } from "pinia";
import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import router from "./presentation/router";
import i18n from "./presentation/language/i18n";
import { vNumbersOnly } from "./presentation/directives/vNumbersOnly";

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.use(i18n);

app.directive("numbers-only", vNumbersOnly);

app.mount("#app");
