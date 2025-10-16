import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])

  const totalItems = computed(() => {
    return items.value.reduce((total, item) => total + item.cantidad, 0)
  })

  const totalPrice = computed(() => {
    return items.value.reduce((total, item) => {
      const precioNumerico = parseFloat(item.precio.replace(/\./g, '').replace(',', '.'))
      return total + (precioNumerico * item.cantidad)
    }, 0)
  })

  function addToCart(producto) {
    const existingItem = items.value.find(item => item.nombre === producto.nombre)

    if (existingItem) {
      existingItem.cantidad += producto.cantidad
    } else {
      items.value.push({ ...producto })
    }
  }

  function removeFromCart(productName) {
    const index = items.value.findIndex(item => item.nombre === productName)
    if (index > -1) {
      items.value.splice(index, 1)
    }
  }

  function updateQuantity(productName, newQuantity) {
    const item = items.value.find(item => item.nombre === productName)
    if (item && newQuantity > 0) {
      item.cantidad = newQuantity
    } else if (item && newQuantity <= 0) {
      removeFromCart(productName)
    }
  }

  function clearCart() {
    items.value = []
  }

  return {
    items,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart
  }
})
