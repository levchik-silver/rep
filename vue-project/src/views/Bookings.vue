<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBookingStore } from '../stores/boocking'

const store = useBookingStore()
const route = useRoute()
const router = useRouter()

const rooms = ['Все', '101', '102', '103']
const selectedRoom = ref(route.query.room || 'Все')

const form = ref({ name: '', room: '101', time: '', purpose: '' })

const filtered = computed(() => {
  if (selectedRoom.value === 'Все') return store.bookings
  return store.bookings.filter(b => b.room === selectedRoom.value)
})

function add() {
  store.addBooking({ ...form.value })
  form.value = { name: '', room: '101', time: '', purpose: '' }
}

function updateQuery() {
  router.push({
    query: selectedRoom.value === 'Все' ? {} : { room: selectedRoom.value },
  })
}


watch(
  () => route.query.room,
  (room) => {
    selectedRoom.value = room || 'Все'
  },
  { immediate: true }
)
</script>
<template>
  <v-container>
    <h1>Бронирования</h1>


    <v-select
      v-model="selectedRoom"
      :items="rooms"
      label="Фильтр по кабинету"
      @update:modelValue="updateQuery"
    />


    <v-form @submit.prevent="add">
      <v-text-field v-model="form.name" label="Имя" />
      <v-select v-model="form.room" :items="rooms" label="Кабинет" />
      <v-text-field v-model="form.time" label="Время" />
      <v-text-field v-model="form.purpose" label="Цель" />
      <v-btn type="submit" color="primary">Добавить</v-btn>
    </v-form>


    <v-row>
      <v-col v-for="b in filtered" :key="b.id" cols="12" md="4">
        <v-card>
          <v-card-title>{{ b.name }}</v-card-title>
          <v-card-text>
            Кабинет: {{ b.room }}

            Время: {{ b.time }}

            Цель: {{ b.purpose }}
          </v-card-text>
          <v-card-actions>
            <v-btn :to="`/bookings/${b.id}`">Подробнее</v-btn>
            <v-btn color="red" @click="store.removeBooking(b.id)">Удалить</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

