
const HomePage = {
  template: `
    <div class="page">
      <h2>Bienvenido al Proyecto Vue</h2>
      <p>Esta es una aplicación SPA que muestra ejemplos de las directivas de Vue:</p>
      <ul>
        <li><strong>v-if / v-else-if / v-else</strong> - Renderizado condicional</li>
        <li><strong>v-show</strong> - Mostrar/ocultar elementos</li>
        <li><strong>v-for</strong> - Renderizar listas</li>
        <li><strong>v-bind:key</strong> - Claves únicas en listas</li>
      </ul>
      
    </div>
  `
};

//v-if, v-else-if, v-else
const VIfPage = {
  data() {
    return {
      estado: 'ninguno'
    };
  },
  template: `
    <div class="page">
      <h2>Ejemplo: v-if / v-else-if / v-else</h2>
      <div class="controls">
        <button @click="estado = 'cargando'">Cargando</button>
        <button @click="estado = 'listo'">Listo</button>
        <button @click="estado = 'ninguno'">Ninguno</button>
      </div>

      <p v-if="estado === 'cargando'">🔄 Cargando... por favor espera.</p>
      <p v-else-if="estado === 'listo'">✅ Listo — todo salió bien.</p>
      <p v-else>ℹ️ Ningún estado activo.</p>
    </div>
  `
};

// v-show
const VShowPage = {
  data() {
    return {
      visible: true
    };
  },
  template: `
    <div class="page">
      <h2>Ejemplo: v-show</h2>
      <label>
        <input type="checkbox" v-model="visible"> Mostrar contenido
      </label>

      <div class="card" v-show="visible">
        <h3>Contenido visible</h3>
        <p>Este bloque usa <code>v-show</code>. Está oculto (display:none) cuando visible = false.</p>
      </div>
    </div>
  `
};


const VForPage = {
  data() {
    return {
      users: [
        { id: 1, name: 'Ana', age: 28 },
        { id: 2, name: 'Luis', age: 34 },
        { id: 3, name: 'María', age: 22 }
      ],
      newUser: { name: '', age: null },
      filter: ''
    };
  },
  computed: {
    filteredUsers() {
      const q = (this.filter || '').toString().toLowerCase().trim();
      if (!q) return this.users;
      return this.users.filter(u => (u.name || '').toLowerCase().includes(q));
    }
  },
  methods: {
    addUser() {
      const name = (this.newUser.name || '').trim();
      const age = Number(this.newUser.age);
      if (!name) {
        alert('Ingresa un nombre válido.');
        return;
      }
      if (!Number.isFinite(age) || age <= 0) {
        alert('Ingresa una edad válida mayor que 0.');
        return;
      }
      
      this.users.push({
        id: Date.now(),
        name,
        age
      });
      
      this.newUser.name = '';
      this.newUser.age = null;
    },
    removeUser(id) {
      this.users = this.users.filter(u => u.id !== id);
    }
  },
  template: `
    <div class="page">
      <h2>Ejemplo: v-for + :key</h2>

      <div class="controls">
        <input v-model="filter" placeholder="Filtrar por nombre">
      </div>

      <ul class="user-list">
        <!-- IMPORTANTE: :key para cada elemento -->
        <li v-for="user in filteredUsers" :key="user.id" class="user-item">
          <strong>{{ user.name }}</strong> — {{ user.age }} años
          <button @click="removeUser(user.id)" title="Eliminar usuario">Eliminar</button>
        </li>
      </ul>

      <h3>Agregar usuario</h3>
      <div class="form-inline">
        <input v-model="newUser.name" placeholder="Nombre">
        <input v-model.number="newUser.age" type="number" placeholder="Edad">
        <button @click="addUser">Agregar</button>
      </div>

      <p v-if="filteredUsers.length === 0">No hay usuarios que coincidan.</p>
    </div>
  `
};

// Ejemplo v-bind:key 
const VBindKeyPage = {
  data() {
    return {
      items: [
        { key: 'a', text: 'Elemento A' },
        { key: 'b', text: 'Elemento B' },
        { key: 'c', text: 'Elemento C' }
      ],
      counter: 0
    };
  },
  methods: {
    shuffle() {
      
      for (let i = this.items.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [this.items[i], this.items[j]] = [this.items[j], this.items[i]];
      }
    },
    replaceFirst() {
      
      if (this.items.length === 0) return;
      this.counter++;
      
      this.items[0] = { key: this.items[0].key, text: `Reemplazado ${this.counter}` };
    },
    changeKeyOfFirst() {
      
      if (this.items.length === 0) return;
      this.counter++;
      this.items[0] = { key: `k${Date.now()}`, text: `NuevaKey ${this.counter}` };
    }
  },
  template: `
    <div class="page">
      <h2>Ejemplo: v-bind:key (comportamiento de reuso vs recreación)</h2>
      <div class="controls">
        <button @click="shuffle">Mezclar</button>
        <button @click="replaceFirst">Reemplazar (misma key)</button>
        <button @click="changeKeyOfFirst">Cambiar key (nueva key)</button>
      </div>

      <ul>
        <li v-for="item in items" :key="item.key">
          {{ item.text }} <small>({{ item.key }})</small>
        </li>
      </ul>

      <p>Observa cómo Vue reusa nodos cuando la clave no cambia, y recrea cuando la clave cambia.</p>
    </div>
  `
};

// Define las rutas
const routes = [
  { path: '/', component: HomePage },
  { path: '/v-if', component: VIfPage },
  { path: '/v-show', component: VShowPage },
  { path: '/v-for', component: VForPage },
  { path: '/v-bind-key', component: VBindKeyPage }
];

// Crear el router
const router = VueRouter.createRouter({
  history: VueRouter.createWebHashHistory(),
  routes
});

// Inicia la app
const app = Vue.createApp({});
app.use(router);
app.mount('#app');
