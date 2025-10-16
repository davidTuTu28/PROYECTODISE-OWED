<template>
  <div class="categoria-page">
    <BannerComponents />
    <div class="categoria-container">
      <h1 class="categoria-titulo">Carrocería</h1>
      <p class="categoria-descripcion">
        Repuestos y accesorios para la carrocería de tu vehículo.
        Luces, parachoques, espejos y todo lo necesario para mantener la apariencia y seguridad de tu auto.
      </p>

      <div class="productos-grid">
        <div
          v-for="producto in productos"
          :key="producto.nombre"
          class="producto-card"
        >
          <img :src="producto.imagen" :alt="producto.nombre" class="producto-img" />
          <h3 class="producto-nombre">{{ producto.nombre }}</h3>
          <p class="producto-marca">{{ producto.marca }}</p>
          <p class="producto-precio">${{ producto.precio }}</p>
          <div class="cantidad-controls">
            <button @click="disminuirCantidad(producto)">-</button>
            <span>{{ producto.cantidad }}</span>
            <button @click="aumentarCantidad(producto)">+</button>
          </div>
          <button class="btn-agregar" @click="addToCart(producto)">Añadir al Carrito</button>
        </div>
      </div>
    </div>
    <footerComponents />
  </div>
</template>

<script>
import BannerComponents from '@/components/BannerComponents.vue'
import footerComponents from '@/components/footerComponents.vue'
import { useCartStore } from '@/stores/cart'

export default {
  name: 'CarroceriaView',
  components: {
    BannerComponents,
    footerComponents
  },
  data() {
    return {
      productos: [
        {
          nombre: "Faros Delanteros LED",
          marca: "Philips",
          precio: "180.000",
          cantidad: 1,
          imagen: "https://http2.mlstatic.com/D_Q_NP_881492-CBT80545775028_112024-O.webp",
        },
        {
          nombre: "Parachoques Delantero",
          marca: "Original",
          precio: "250.000",
          cantidad: 1,
          imagen: "https://image.made-in-china.com/202f0j00LkahtfwGsScu/Parachoques-delantero-de-acero-para-camioneta-Pickup-para-Toyota-Hilux-Land-Cruiser-LC200-Tacoma-Tundra-Fj-Cruiser-Mitsubishi-L200.webp",
        },
        {
          nombre: "Espejo Retrovisor",
          marca: "Gentex",
          precio: "75.000",
          cantidad: 1,
          imagen: "https://i5.walmartimages.com/asr/be81ee43-7cd6-4e31-b2e7-fdb5dd796dc5.54de70923b4231fc2155d342065cd881.jpeg",
        },
        {
          nombre: "Llantas de Aleación",
          marca: "Michelin",
          precio: "450.000",
          cantidad: 1,
          imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqqrCMVVDFS3vyt0g-Tn4ksqw9jS_3SZyb3A&s",
        },
        {
          nombre: "Antena de Radio",
          marca: "Metra",
          precio: "15.000",
          cantidad: 1,
          imagen: "https://http2.mlstatic.com/D_NQ_NP_966118-MCO74352557877_022024-O.webp",
        },
        {
          nombre: "Molduras Laterales",
          marca: "WeatherTech",
          precio: "35.000",
          cantidad: 1,
          imagen: "https://http2.mlstatic.com/D_NQ_NP_795535-CBT81245031980_122024-O.webp",
        },
      ],
    };
  },
  computed: {
    cartStore() {
      return useCartStore();
    },
  },
  methods: {
    aumentarCantidad(producto) {
      producto.cantidad++;
    },
    disminuirCantidad(producto) {
      if (producto.cantidad > 1) producto.cantidad--;
    },
    addToCart(producto) {
      this.cartStore.addToCart(producto);
    },
  },
};
</script>

<style scoped>
.categoria-page {
  min-height: 100vh;
}

.categoria-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.categoria-titulo {
  font-size: 2.5rem;
  color: #333;
  text-align: center;
  margin-bottom: 10px;
}

.categoria-descripcion {
  text-align: center;
  color: #666;
  font-size: 1.1rem;
  margin-bottom: 40px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.productos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 30px;
}

.producto-card {
  background: white;
  border: 1px solid #eee;
  border-radius: 10px;
  padding: 20px;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.producto-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.producto-img {
  max-width: 100%;
  height: 150px;
  object-fit: contain;
  margin-bottom: 15px;
}

.producto-nombre {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin-bottom: 5px;
}

.producto-marca {
  color: #777;
  font-size: 14px;
  margin-bottom: 10px;
}

.producto-precio {
  font-size: 18px;
  font-weight: bold;
  color: #28a745;
  margin-bottom: 15px;
}

.cantidad-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-bottom: 15px;
}

.cantidad-controls button {
  border: none;
  background: #007bff;
  color: white;
  font-size: 18px;
  width: 30px;
  height: 30px;
  border-radius: 5px;
  cursor: pointer;
}

.btn-agregar {
  background: #2563eb;
  color: white;
  font-size: 14px;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  border: none;
  width: 100%;
  font-weight: bold;
}

.btn-agregar:hover {
  background: #1d4ed8;
}
</style>
