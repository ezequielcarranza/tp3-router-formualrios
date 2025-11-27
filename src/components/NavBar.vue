<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container">
      <router-link to="/" class="navbar-brand">Mi Aplicación</router-link>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <router-link
              to="/formulario"
              class="nav-link"
              :class="{ active: $route.path === '/formulario' }"
            >
              Formulario
            </router-link>
          </li>
          <li class="nav-item">
            <router-link
              to="/usuarios"
              class="nav-link"
              :class="{ active: $route.path === '/usuarios' }"
            >
              Usuarios
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
</script>

<style scoped>
.navbar-brand {
  font-weight: bold;
}
</style>

