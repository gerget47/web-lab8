<script setup lang="ts">
import { onMounted, ref } from 'vue'

import type { Todo } from '../types'

const props = defineProps<{ task: Todo | null }>()
const emit = defineEmits<{ save: [title: string]; close: [] }>()
const title = ref(props.task?.title ?? '')
const error = ref('')
const dialog = ref<HTMLDialogElement | null>(null)

onMounted(() => dialog.value?.showModal())

function submit() {
  const value = title.value.trim()
  if (!value) {
    error.value = 'Введите название задачи'
    return
  }
  emit('save', value)
}
</script>

<template>
  <dialog
    ref="dialog"
    class="dialog"
    aria-labelledby="dialog-title"
    @cancel.prevent="emit('close')"
  >
    <form @submit.prevent="submit">
      <h2 id="dialog-title" class="dialog__title">
        {{ task ? 'Редактировать задачу' : 'Новая задача' }}
      </h2>
      <label
        >Название задачи
        <input
          v-model="title"
          class="field"
          maxlength="120"
          required
          autofocus
          @input="error = ''"
        />
      </label>
      <p v-if="error" class="dialog__status" role="alert">{{ error }}</p>
      <div class="dialog__actions">
        <button class="button" type="submit">Сохранить</button>
        <button class="button" type="button" @click="emit('close')">
          Отмена
        </button>
      </div>
    </form>
  </dialog>
</template>
