// src/i18n.js
import Vue from 'vue';
import VueI18n from 'vue-i18n';

Vue.use(VueI18n);

const messages = {
  en: {
    message: {
      words: 'Words',
      new: 'New',
      test: 'Test',
      history: 'History',
      edit: 'Edit',
      show: 'Show',
      destroy: 'Destroy',
    }
  },
  vi: {
    message: {
      words: 'Từ vựng',
      new: 'Thêm',
      test: 'Kiểm tra',
      history: 'Lịch sử',
      edit: 'Chỉnh sửa',
      show: 'Chi tiết',
      destroy: 'Xóa',
    }
  }
};

const i18n = new VueI18n({
  locale: 'en', // mặc định tiếng Anh
  messages,
});

export default i18n;
