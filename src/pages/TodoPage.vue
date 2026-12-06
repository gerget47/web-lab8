<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { useTodoStore } from '../stores/todo'
import type { Todo } from '../types'
import TodoList from '../components/TodoList.vue'
import AddTodoModal from '../components/AddTodoModal.vue'
import SearchBar from '../components/SearchBar.vue'

const todo = useTodoStore()
const search = ref('')
const modalOpen = ref(false)
const editingTask = ref<Todo | null>(null)
let modalTrigger: HTMLElement | null = null

const query = computed(() => search.value.trim().toLowerCase())
const visibleTasks = computed(() =>
  todo.ownTasks
    .filter((task) => task.title.toLowerCase().includes(query.value))
    .sort((first, second) => Number(first.done) - Number(second.done))
)

function openModal(task: Todo | null = null) {
  const activeElement = document.activeElement
  modalTrigger = activeElement instanceof HTMLElement ? activeElement : null
  editingTask.value = task
  modalOpen.value = true
}

function closeModal() {
  modalOpen.value = false
  editingTask.value = null
  nextTick(() => modalTrigger?.focus())
}

function saveTask(title: string) {
  todo.save(title, editingTask.value?.id)
  closeModal()
}
</script>

<template>
  <h1 class="page-title">Мои задачи</h1>
  <div class="app__toolbar">
    <SearchBar v-model="search" />
    <button class="button" type="button" @click="openModal()">
      Добавить задачу
    </button>
  </div>
  <TodoList
    :tasks="visibleTasks"
    :searching="Boolean(query)"
    @toggle="todo.toggle($event.id)"
    @edit="openModal"
    @delete="todo.remove($event.id)"
  />
  <AddTodoModal
    v-if="modalOpen"
    :task="editingTask"
    @save="saveTask"
    @close="closeModal"
  />
</template>
