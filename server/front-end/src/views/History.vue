<template>
  <div>
    <h2>{{ $t('message.history') }}</h2>
    <ul>
      <li v-for="(result, index) in history" :key="index">
        {{ result.languageTested }} - {{ result.correctAnswers }}/{{ result.totalQuestions }} ({{ result.score }}%) at {{ new Date(result.createdAt).toLocaleString() }}
      </li>
    </ul>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'history',
  data() {
    return {
      history: []
    };
  },
  async mounted() {
    const res = await axios.get('http://localhost:3000/test-results');
    this.history = res.data;
  }
};
</script>
