import Vue from 'vue'
import App from './App.vue'
import router from './router'

import VueI18n from 'vue-i18n'
import en from './i18n/en'
import vi from './i18n/vi'

import 'semantic-ui-css/semantic.css'

Vue.config.productionTip = false
Vue.use(VueI18n);

const messages = {
  en,
  vi
};

const i18n = new VueI18n({
  locale: 'en', // mặc định tiếng Anh
  fallbackLocale: 'en',
  messages
});

new Vue({
  router,
  i18n,
  render: function (h) { return h(App) },
}).$mount('#app');
