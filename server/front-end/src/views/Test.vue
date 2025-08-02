<template>
  <div>
    <h1>{{ $t('message.practiceTitle') }}</h1>

    <div class="ui form">
      <div class="field">
        <label>{{ $t('message.promptLang') }}</label>
        <select v-model="promptLang" class="ui dropdown">
          <option value="german">German</option> 
          <option value="english">English</option>
          <option value="vietnamese">Vietnamese</option>
        </select>
      </div>
      <div class="field">
        <label>{{ $t('message.answerLang') }}</label>
        <select v-model="answerLang" class="ui dropdown">
          <option value="english">English</option>
          <option value="german">German</option>
          <option value="vietnamese">Vietnamese</option>
        </select>
      </div>
    </div>

    <div v-if="currentWord">
      <div class="ui segment">
        <p>
          <strong>{{ getLangLabel(promptLang) }}:</strong>
          {{ currentWord[promptLang] }}
          <button class="ui mini basic button" @click="lookupWord(currentWord[promptLang])">
            🔍 {{ $t('message.lookup') }}
          </button>
        </p>

        <div v-if="lookupResult">
          <p><strong>{{ $t('message.definition') }}:</strong> {{ lookupResult }}</p>
        </div>

        <div class="ui input">
          <input v-model="answer" :placeholder="$t('message.enterTranslation')" />
        </div>

        <button class="ui button primary" @click="checkAnswer">{{ $t('message.submit') }}</button>

        <p v-if="feedback" :class="{'correct': isCorrect, 'wrong': !isCorrect}">
          {{ feedback }}
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { api } from '../helpers/helpers';
import axios from 'axios';

export default {
  name: 'test',
  data() {
    return {
      words: [],
      currentWord: null,
      answer: '',
      feedback: '',
      isCorrect: false,
      promptLang: 'german',
      answerLang: 'english',
      correctCount: 0,
      totalAsked: 0,
      lookupResult: ''
    };
  },
  methods: {
    async loadWords() {
      this.words = await api.getWords();
      this.getRandomWord();
    },
    getRandomWord() {
      const randomIndex = Math.floor(Math.random() * this.words.length);
      this.currentWord = this.words[randomIndex];
      this.answer = '';
      this.feedback = '';
      this.lookupResult = '';
    },
    async checkAnswer() {
      if (!this.currentWord) return;

      const expected = this.currentWord[this.answerLang]?.toLowerCase().trim();
      const userAnswer = this.answer?.toLowerCase().trim();
      this.totalAsked++;

      if (expected === userAnswer) {
        this.feedback = '✅ Correct!';
        this.isCorrect = true;
        this.correctCount++;
      } else {
        this.feedback = `❌ ${this.$t('message.correctAnswer') || 'Correct answer'}: "${this.currentWord[this.answerLang]}"`;
        this.isCorrect = false;
      }

      if (this.totalAsked >= 5) {
        const testResult = {
          correctAnswers: this.correctCount,
          totalQuestions: this.totalAsked,
          score: Math.round((this.correctCount / this.totalAsked) * 100),
          languageTested: `${this.promptLang} ➝ ${this.answerLang}`
        };

        await axios.post('http://localhost:3000/test-results', testResult);
        alert(this.$t('message.testSaved') || '✅ Test finished and saved!');
        this.correctCount = 0;
        this.totalAsked = 0;
      }

      setTimeout(() => this.getRandomWord(), 2500);
    },
    getLangLabel(lang) {
      return {
        german: 'German',
        english: 'English',
        vietnamese: 'Vietnamese'
      }[lang] || lang;
    },
    async lookupWord(word) {
      if (this.promptLang !== 'english') {
        this.lookupResult = this.$t('message.onlyEnglishLookup') || 'Only English words can be looked up.';
        return;
      }

      try {
        const res = await axios.get(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        this.lookupResult = res.data[0]?.meanings[0]?.definitions[0]?.definition || 'No definition found.';
      } catch (err) {
        this.lookupResult = '❌ No definition found.';
      }
    }
  },
  mounted() {
    this.loadWords();
  }
};
</script>

<style scoped>
.correct {
  color: green;
}
.wrong {
  color: red;
}
</style>
