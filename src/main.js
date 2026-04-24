import { createApp } from 'vue';
import { Quasar } from 'quasar';
import '@quasar/extras/material-icons/material-icons.css';
import 'quasar/dist/quasar.css';

import App from './App.vue';
import quasarUserOptions from './quasar-user-options';
import router from './router';
import { pinia } from './stores';
import { useThemeStore } from './stores/themeStore';

const app = createApp(App);

app.use(Quasar, quasarUserOptions);
app.use(pinia);
app.use(router);

const themeStore = useThemeStore(pinia);
themeStore.initialize();

app.mount('#app');
