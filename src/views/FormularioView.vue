<template>
  <div class="container mt-4">
    <h1 class="mb-4">Formulario de Usuario</h1>
    
    <form @submit.prevent="agregarUsuario" class="card p-4">
      <div class="mb-3">
        <label for="nombre" class="form-label">Nombre</label>
        <input
          type="text"
          class="form-control"
          :class="{ 'is-invalid': errores.nombre }"
          id="nombre"
          v-model="formulario.nombre"
          @blur="validarNombre"
        />
        <div v-if="errores.nombre" class="invalid-feedback">
          {{ errores.nombre }}
        </div>
      </div>

      <div class="mb-3">
        <label for="edad" class="form-label">Edad</label>
        <input
          type="number"
          class="form-control"
          :class="{ 'is-invalid': errores.edad }"
          id="edad"
          v-model.number="formulario.edad"
          @blur="validarEdad"
        />
        <div v-if="errores.edad" class="invalid-feedback">
          {{ errores.edad }}
        </div>
      </div>

      <div class="mb-3">
        <label for="email" class="form-label">Email</label>
        <input
          type="email"
          class="form-control"
          :class="{ 'is-invalid': errores.email }"
          id="email"
          v-model="formulario.email"
          @blur="validarEmail"
        />
        <div v-if="errores.email" class="invalid-feedback">
          {{ errores.email }}
        </div>
      </div>

      <button type="submit" class="btn btn-primary">Agregar</button>
    </form>

    <div v-if="usuarios.length > 0" class="mt-4">
      <h2 class="mb-3">Usuarios Ingresados</h2>
      <table class="table table-striped table-bordered">
        <thead class="table-dark">
          <tr>
            <th>Nombre</th>
            <th>Edad</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(usuario, index) in usuarios" :key="index">
            <td>{{ usuario.nombre }}</td>
            <td>{{ usuario.edad }}</td>
            <td>{{ usuario.email }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const formulario = reactive({
  nombre: '',
  edad: '',
  email: ''
})

const errores = reactive({
  nombre: '',
  edad: '',
  email: ''
})

const usuarios = ref([])

const validarNombre = () => {
  errores.nombre = ''
  
  if (!formulario.nombre.trim()) {
    errores.nombre = 'El nombre es requerido'
    return false
  }
  
  if (formulario.nombre.length < 5 || formulario.nombre.length > 15) {
    errores.nombre = 'El nombre debe tener entre 5 y 15 caracteres'
    return false
  }
  
  return true
}

const validarEdad = () => {
  errores.edad = ''
  
  if (!formulario.edad) {
    errores.edad = 'La edad es requerida'
    return false
  }
  
  const edadNum = Number(formulario.edad)
  
  if (isNaN(edadNum) || edadNum < 18 || edadNum > 120) {
    errores.edad = 'La edad debe estar entre 18 y 120 años'
    return false
  }
  
  return true
}

const validarEmail = () => {
  errores.email = ''
  
  if (!formulario.email.trim()) {
    errores.email = 'El email es requerido'
    return false
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  
  if (!emailRegex.test(formulario.email)) {
    errores.email = 'El email no es válido'
    return false
  }
  
  return true
}

const validarFormulario = () => {
  const nombreValido = validarNombre()
  const edadValida = validarEdad()
  const emailValido = validarEmail()
  
  return nombreValido && edadValida && emailValido
}

const agregarUsuario = () => {
  if (validarFormulario()) {
    usuarios.value.push({
      nombre: formulario.nombre.trim(),
      edad: Number(formulario.edad),
      email: formulario.email.trim()
    })
    
    // Limpiar formulario
    formulario.nombre = ''
    formulario.edad = ''
    formulario.email = ''
    
    // Limpiar errores
    errores.nombre = ''
    errores.edad = ''
    errores.email = ''
  }
}
</script>

<style scoped>
.container {
  max-width: 800px;
}
</style>

