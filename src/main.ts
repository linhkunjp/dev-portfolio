import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import App from './App.vue'

import './assets/main.css'
import messages from "@/utils/locales/messages";
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const i18n = createI18n({
    legacy: false,
    locale: localStorage.getItem("locale") || "vi_VN",
    messages: messages,
    silentTranslationWarn: true,
    silentFallbackWarn: true,
});

const vuetify = createVuetify({
    components,
    directives,
})


const app = createApp(App)


app.use(createPinia())
app.use(i18n)
app.use(vuetify)

app.mount('#app')
