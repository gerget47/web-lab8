<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from './stores/user'
import ThemeToggle from './components/ThemeToggle.vue'

const router = useRouter()
const user = useUserStore()
const dark = ref(false)

watch(
  dark,
  (value) => {
    document.documentElement.dataset.theme = value ? 'dark' : 'light'
  },
  { immediate: true }
)

function logout() {
  user.logout()
  router.replace('/login')
}
</script>

<template>
  <div class="app">
    <header class="app__header">
      <nav class="site-nav" aria-label="Страницы">
        <router-link v-if="user.currentUser" to="/todo">Мои задачи</router-link>
        <template v-else>
          <router-link to="/login">Вход</router-link>
          <router-link to="/register">Регистрация</router-link>
        </template>
        <router-link to="/about">О приложении</router-link>
      </nav>
      <div class="site-nav">
        <ThemeToggle v-model="dark" />
        <button
          v-if="user.currentUser"
          class="button"
          type="button"
          @click="logout"
        >
          Выйти
        </button>
      </div>
    </header>
    <main>
      <router-view />
    </main>
  </div>
</template>
