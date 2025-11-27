<template>
  <div class="container mt-4">
    <h1 class="mb-4">Usuarios de MockAPI</h1>
    
    <div v-if="cargando" class="text-center">
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Cargando...</span>
      </div>
      <p class="mt-2">Cargando usuarios...</p>
    </div>
    
    <div v-else-if="error" class="alert alert-danger" role="alert">
      <strong>Error:</strong> {{ error }}
    </div>
    
    <div v-else>
      <table class="table table-striped table-bordered">
        <thead class="table-dark">
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Teléfono</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="usuario in usuarios" :key="usuario.id">
            <td>{{ usuario.nombre }}</td>
            <td>{{ usuario.email }}</td>
            <td>{{ obtenerTelefono(usuario) }}</td>
          </tr>
        </tbody>
      </table>
      
      <div v-if="usuarios.length === 0" class="alert alert-info" role="alert">
        No hay usuarios disponibles.
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const usuarios = ref([])
const cargando = ref(true)
const error = ref(null)

// URL base de mockapi.io - el usuario deberá crear un recurso llamado "usuarios"
// Ejemplo: https://TU_API_ID.mockapi.io/usuarios
const API_URL = 'https://TU_API_ID.mockapi.io/usuarios'

const obtenerUsuarios = async () => {
  cargando.value = true
  error.value = null
  
  try {
    const respuesta = await axios.get(API_URL)
    usuarios.value = respuesta.data
  } catch (err) {
    error.value = 'No se pudieron cargar los usuarios. Asegúrate de que la API esté configurada correctamente en UsuariosView.vue'
    console.error('Error al obtener usuarios:', err)
  } finally {
    cargando.value = false
  }
}

const obtenerTelefono = (usuario) => {
  return usuario['número de teléfono'] || 
         usuario.telefono || 
         usuario['numero de telefono'] || 
         usuario.numeroTelefono || 
         'N/A'
}

onMounted(() => {
  obtenerUsuarios()
})
</script>

<style scoped>
.container {
  max-width: 1000px;
}
</style>

