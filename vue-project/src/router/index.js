
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/HomeView.vue'
import Bookings from '../views/Bookings.vue'
import BookingDetails from '../views/BookingDetails.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/bookings', name: 'bookings', component: Bookings },
  { path: '/bookings/:id', name: 'details', component: BookingDetails },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})