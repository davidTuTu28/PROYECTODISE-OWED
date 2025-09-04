<template>
  <header class="banner">
    <div class="top-bar">
     
      <img src="@/assets/logo.png" alt="Logo" class="logo" />

      
      <nav class="menu">
        <div class="menu-wrapper">
          <span class="menu-text" @click="toggleMenu">
            Menú ▾
          </span>
          <ul v-show="menuAbierto" class="dropdown">
            <li>Lubricantes</li>
            <li>Motor</li>
            <li>Dirección y Suspensión</li>
            <li>Carrocería</li>
          </ul>
        </div>
      </nav>

      <!-- Botón Login  no funciona puro lujo  -->
      <button class="login-btn">Login</button>
    </div>
  </header>
</template>

<script>
export default {
  name: "BannerComponents",
  data() {
    return {
      menuAbierto: false, 
    };
  },
  methods: {
    toggleMenu() {
      this.menuAbierto = !this.menuAbierto;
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
</style>
