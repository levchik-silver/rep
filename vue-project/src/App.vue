
<template>
  <v-app>
    <v-app-bar color="primary">
      <v-app-bar-title>Бронирование</v-app-bar-title>
      <v-btn to="/">Главная</v-btn>
      <v-btn to="/bookings">Бронирования</v-btn>
    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>