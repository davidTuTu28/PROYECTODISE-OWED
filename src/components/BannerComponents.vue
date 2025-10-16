<template>
  <header class="banner">
    <div class="top-bar">
     
     <router-link to="/" class="logo-link">
        <img src="@/assets/logo.png" alt="Logo" class="logo" />
      </router-link>
      
      <nav class="menu">
        <div class="menu-wrapper">
          <span class="menu-text" @click="toggleMenu">
            Menú ▾
          </span>
          <ul v-show="menuAbierto" class="dropdown">
            <li><router-link to="/lubricantes">Lubricantes</router-link></li>
            <li><router-link to="/motor">Motor</router-link></li>
            <li><router-link to="/direccion-suspension">Dirección y Suspensión</router-link></li>
            <li><router-link to="/carroceria">Carrocería</router-link></li>
          </ul>
        </div>
      </nav>

      <!-- Botón Login -->
      <router-link to="/login" class="login-btn">Login</router-link>

      <!-- Carrito de Compras -->
      <div class="cart-container">
        <button class="cart-btn" @click="toggleCart">
          🛒 <span v-if="cartStore.totalItems > 0" class="cart-count">{{ cartStore.totalItems }}</span>
        </button>
        <div v-show="showCart" class="cart-dropdown">
          <h4>Carrito de Compras</h4>
          <div v-if="cartStore.items.length === 0" class="empty-cart">
            El carrito está vacío
          </div>
          <div v-else class="cart-items">
            <div v-for="item in cartStore.items" :key="item.nombre" class="cart-item">
              <img :src="item.imagen" :alt="item.nombre" class="cart-item-img" />
              <div class="cart-item-info">
                <h5>{{ item.nombre }}</h5>
                <p>{{ item.marca }}</p>
                <p>Cantidad: {{ item.cantidad }}</p>
                <p>${{ item.precio }}</p>
              </div>
              <button @click="cartStore.removeFromCart(item.nombre)" class="remove-btn">×</button>
            </div>
            <div class="cart-total">
              <strong>Total: ${{ cartStore.totalPrice.toLocaleString() }}</strong>
            </div>
            <router-link to="/checkout" class="checkout-btn">Proceder al Pago</router-link>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script>
import { useCartStore } from '@/stores/cart'

export default {
  name: "BannerComponents",
  data() {
    return {
      menuAbierto: false,
      showCart: false,
    };
  },
  computed: {
    cartStore() {
      return useCartStore();
    }
  },
  methods: {
    toggleMenu() {
      this.menuAbierto = !this.menuAbierto;
    },
    toggleCart() {
      this.showCart = !this.showCart;
    },
  },
};
</script>

<style scoped>
.banner {
  background: #e7e8e9;
  padding: 10px 20px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  height: 50px;
}


.menu-wrapper {
  position: relative;
  display: inline-block;
}

.menu-text {
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  color: #333;
  padding: 8px 12px;
  border-radius: 6px;
  transition: background 0.2s;
  user-select: none;
}

.menu-text:hover {
  background: #eaeaea;
}


.dropdown {
  position: absolute;
  top: 40px;
  left: 0;
  background: white;
  border-radius: 6px;
  padding: 10px;
  flex-direction: column;
  gap: 10px;
  list-style: none;
  min-width: 180px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  z-index: 100;
}

.dropdown li {
  padding: 8px 10px;
  cursor: pointer;
  transition: background 0.2s;
  font-size: 15px;
}

.dropdown li:hover {
  background: #f0f0f0;
  border-radius: 4px;
}


.login-btn {
  background: #007bff;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
}

.login-btn:hover {
  background: #0056b3;
}

/* Estilos del carrito */
.cart-container {
  position: relative;
  display: inline-block;
}

.cart-btn {
  background: #28a745;
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  position: relative;
}

.cart-btn:hover {
  background: #218838;
}

.cart-count {
  background: #dc3545;
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 12px;
  position: absolute;
  top: -8px;
  right: -8px;
  min-width: 18px;
  text-align: center;
}

.cart-dropdown {
  position: absolute;
  top: 50px;
  right: 0;
  background: white;
  border-radius: 8px;
  padding: 15px;
  min-width: 300px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  max-height: 400px;
  overflow-y: auto;
}

.cart-dropdown h4 {
  margin: 0 0 10px 0;
  color: #333;
}

.empty-cart {
  text-align: center;
  color: #666;
  padding: 20px;
}

.cart-items {
  max-height: 250px;
  overflow-y: auto;
}

.cart-item {
  display: flex;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #eee;
}

.cart-item:last-child {
  border-bottom: none;
}

.cart-item-img {
  width: 50px;
  height: 50px;
  object-fit: contain;
  margin-right: 10px;
}

.cart-item-info h5 {
  margin: 0 0 5px 0;
  font-size: 14px;
  color: #333;
}

.cart-item-info p {
  margin: 2px 0;
  font-size: 12px;
  color: #666;
}

.remove-btn {
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  cursor: pointer;
  font-size: 14px;
  margin-left: auto;
}

.remove-btn:hover {
  background: #c82333;
}

.cart-total {
  margin: 15px 0;
  text-align: center;
  padding: 10px;
  background: #f8f9fa;
  border-radius: 5px;
}

.checkout-btn {
  width: 100%;
  background: #007bff;
  color: white;
  border: none;
  padding: 10px;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
}

.checkout-btn:hover {
  background: #0056b3;
}
</style>
