
<template>
  <v-container v-if="booking">
    <h1>Детали бронирования</h1>
    <p><b>ID:</b> {{ booking.id }}</p>
    <p><b>Имя:</b> {{ booking.name }}</p>
    <p><b>Кабинет:</b> {{ booking.room }}</p>
    <p><b>Время:</b> {{ booking.time }}</p>
    <p><b>Цель:</b> {{ booking.purpose }}</p>
    <v-btn to="/bookings">Назад</v-btn>
  </v-container>
  <v-container v-else>
    <h2>Бронирование не найдено</h2>
  </v-container>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useBookingStore } from '../stores/boocking'

const route = useRoute()
const store = useBookingStore()

const booking = computed(() =>
  store.bookings.find(b => b.id == route.params.id)
)
</script>