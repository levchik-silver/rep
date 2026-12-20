import { defineStore } from 'pinia'

export const useBookingStore = defineStore('booking', {
  state: () => ({
    bookings: [
      { id: 1, name: 'Иван', room: '101', time: '10:00', purpose: 'Совещание' },
      { id: 2, name: 'Мария', room: '102', time: '11:00', purpose: 'Собеседование' },
      { id: 3, name: 'Петр', room: '103', time: '12:00', purpose: 'Обучение' },
      { id: 4, name: 'Анна', room: '101', time: '14:00', purpose: 'Переговоры' },
      { id: 5, name: 'Олег', room: '102', time: '15:00', purpose: 'Встреча' },
    ],
  }),
  actions: {
    addBooking(booking) {
      const newId = Date.now()
      this.bookings.push({ ...booking, id: newId })
    },
    removeBooking(id) {
      this.bookings = this.bookings.filter(b => b.id !== id)
    },
  },
})