import { createPinia } from "pinia";
import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import router from "./presentation/router";
import i18n from "./presentation/language/i18n";
import { vNumbersOnly } from "./presentation/directives/vNumbersOnly";
import { useLeaderboardStore } from "./presentation/store/useLeaderboardStore";

const app = createApp(App);
const pinia = createPinia();
app.use(pinia);
app.use(router);
app.use(i18n);

app.directive("numbers-only", vNumbersOnly);

const leaderboardStore = useLeaderboardStore();
leaderboardStore.initializeLeaderboard();

app.mount("#app");
