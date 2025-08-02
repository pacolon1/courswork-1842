<template>
  <div>
    <h1>{{ $t('message.words') }}</h1>
    <table id="words" class="ui celled compact table">
      <thead>
        <tr>
          <th>English</th>
          <th>German</th>
          <th>Vietnamese</th>
          <th colspan="3"></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(word, i) in words" :key="i">
          <td>{{ word.english }}</td>
          <td>{{ word.german }}</td>
          <td>{{ word.vietnamese }}</td>
          <td width="75" class="center aligned">
          <router-link :to="{ name: 'show',params: {id: word._id}}">{{ $t('message.show') }}</router-link></td>
          <td width="75" class="center aligned">
          <router-link :to="{ name: 'edit' , params: { id: word._id }}">{{ $t('message.edit') }}</router-link></td>
          <td width="75" class="center aligned">
          <a href="#" @click.prevent="onDestroy(word._id)">{{ $t('message.destroy') }}</a></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { api } from '../helpers/helpers';

export default {
  name: 'words',
  data() {
    return {
      words: []
    };
  },
  methods: {
    async onDestroy(id) {
      const sure = window.confirm('Are you sure?');
      if (!sure) return;
      await api.deleteWord(id);
      this.flash('Word deleted successfully!', 'success');
      const newWords = this.words.filter(word => word._id !== id);
      this.words = newWords;
    }
  },
  async mounted() {
    this.words = await api.getWords();
  }
};
</script>
