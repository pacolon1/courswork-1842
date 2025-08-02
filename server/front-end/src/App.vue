<template>
  <div id="app">
    <div class="ui inverted segment navbar">
      <div class="ui center aligned container">
        <div class="ui large secondary inverted pointing menu compact">
          <router-link to="/words" exact class="item">
            <i class="comment outline icon"></i> {{ $t('message.words') }}
          </router-link>
          <router-link to="/words/new" class="item">
            <i class="plus circle icon"></i> {{ $t('message.new') }}
          </router-link>
          <router-link to="/test" class="item">
            <i class="graduation cap icon"></i> {{ $t('message.test') }}
          </router-link>
          <router-link to="/history" class="item">
            <i class="history icon"></i> {{ $t('message.history') }}
          </router-link>

           <div class="right menu">
            <div class="item">
              <select v-model="$i18n.locale" class="ui dropdown">
                <option value="en">EN</option>
                <option value="vi">VI</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="ui text container">
      <flash-message class="myFlash"></flash-message>
      <div class="ui one column grid">
        <div class="column">
          <router-view />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'app'
};
</script>

<style>
#app > .ui.navbar {
  margin-bottom: 1.5em;
}

.myFlash {
  width: 250px;
  margin: 10px;
  position: absolute;
  top: 5px;
  right: 0;
}

input#id {
  width: 300px;
}

div.label {
  width: 120px;
}

button.ui.button {
  margin-top: 15px;
  display: block;
}
</style>
