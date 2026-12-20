<script setup>
import { useBookingStore } from '../stores/boocking'
const store = useBookingStore()
</script>
<template>
  <v-container>
    <h1>Приложение бронирования</h1>
    <p>Короткое описание: управление бронями кабинетов.</p>
    <p>Всего бронирований: {{ store.bookings.length }}</p>
  </v-container>
</template>

