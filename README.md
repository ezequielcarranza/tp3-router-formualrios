# TP3 - Router y Formularios

Proyecto desarrollado con Vue 3 y Vite que implementa un sistema de navegación con router, formularios con validaciones y consumo de API externa.

## Características

- ✅ Router con Vue Router 4
- ✅ Formulario con validaciones (nombre, edad, email)
- ✅ Tabla que muestra usuarios ingresados en tiempo real
- ✅ Componente que obtiene usuarios de MockAPI.io
- ✅ Bootstrap 5 para estilos
- ✅ Validaciones en tiempo real con mensajes de error

## Instalación

```sh
npm install
```

## Configuración de MockAPI.io

Para que la funcionalidad de usuarios funcione correctamente, necesitas:

1. Crear una cuenta en [MockAPI.io](https://mockapi.io/)
2. Crear un nuevo recurso llamado `usuarios`
3. Agregar los siguientes campos al recurso:
   - `nombre` (string)
   - `email` (string)
   - `número de teléfono` (string)
4. Copiar tu API URL (ejemplo: `https://TU_API_ID.mockapi.io/usuarios`)
5. Actualizar la constante `API_URL` en `src/views/UsuariosView.vue` con tu URL

Ejemplo:
```javascript
const API_URL = 'https://TU_API_ID.mockapi.io/usuarios'
```

## Ejecución

### Modo desarrollo

```sh
npm run dev
```

### Compilación para producción

```sh
npm run build
```

### Vista previa de producción

```sh
npm run preview
```

## Estructura del Proyecto

```
src/
├── components/
│   └── NavBar.vue          # Barra de navegación
├── views/
│   ├── FormularioView.vue  # Vista del formulario con validaciones
│   └── UsuariosView.vue    # Vista que obtiene usuarios de MockAPI
├── router/
│   └── index.js            # Configuración del router
├── App.vue                 # Componente principal
└── main.js                 # Punto de entrada
```

## Validaciones del Formulario

- **Nombre**: Requerido, entre 5 y 15 caracteres
- **Edad**: Requerida, entre 18 y 120 años
- **Email**: Requerido, formato válido de email

Los datos válidos se muestran automáticamente en una tabla debajo del formulario.

## Tecnologías Utilizadas

- Vue 3 (Composition API)
- Vue Router 4
- Axios
- Bootstrap 5
- Vite

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).
