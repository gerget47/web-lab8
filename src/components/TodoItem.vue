<script setup lang="ts">
import type { Todo } from '../types'

defineProps<{ task: Todo }>()
const emit = defineEmits<{ toggle: []; edit: []; delete: [] }>()
</script>

<template>
  <li class="task">
    <label class="task__label">
      <input
        class="task__checkbox"
        type="checkbox"
        :checked="task.done"
        @change="emit('toggle')"
      />
      <span class="task__title" :class="{ 'line-through': task.done }">{{
        task.title
      }}</span>
    </label>
    <div class="task__actions">
      <button class="button" type="button" @click="emit('edit')">
        Редактировать
      </button>
      <button class="button" type="button" @click="emit('delete')">
        Делитнуть
      </button>
    </div>
  </li>
</template>
