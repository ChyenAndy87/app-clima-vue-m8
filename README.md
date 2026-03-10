# App de Clima con Sistema de Usuarios

## Descripción del proyecto

Esta aplicación es una **SPA desarrollada con Vue 3 y Vite** que permite consultar información climática y navegar entre distintas vistas.

En esta iteración del proyecto se agregó un **sistema básico de autenticación de usuarios**, utilizando **Vuex para manejar el estado global** y **Vue Router para la navegación y protección de rutas**.

Cuando un usuario inicia sesión, la aplicación reconoce su sesión y muestra información personalizada, como sus lugares favoritos y preferencias de clima.

---

## Sistema de usuarios

El sistema de autenticación utiliza **usuarios simulados (mock)** definidos en el frontend.

Cada usuario guarda la siguiente información:

* **id**: identificador del usuario
* **name**: nombre del usuario
* **email**: correo electrónico
* **password**: contraseña
* **favorites**: lista de lugares favoritos
* **prefs**: preferencias del usuario (por ejemplo unidad de temperatura o tema)

Ejemplo de usuario:

```
{
  id: 1,
  name: "Ana",
  email: "ana@mail.com",
  password: "1234",
  favorites: ["Buenos Aires", "Madrid"],
  prefs: {
    tempUnit: "C",
    theme: "light"
  }
}
```

Los datos del usuario autenticado se almacenan en **Vuex**, incluyendo:

* `user`: información del usuario actual
* `isAuthenticated`: indica si hay una sesión activa

---

## Rutas de la aplicación

Las principales rutas de la aplicación son:

* `/` → Página principal con información del clima
* `/detalle/:nombre` → Vista de detalle de una ciudad
* `/login` → Formulario de inicio de sesión
* `/perfil` → Página protegida con información del usuario

La ruta **/perfil** es una **ruta protegida**, por lo que solo se puede acceder si el usuario ha iniciado sesión.
Si un usuario no autenticado intenta acceder, es redirigido a `/login`.

---

## Usuarios de prueba

Para probar el login se pueden utilizar los siguientes usuarios:

Usuario 1
email: `ana@mail.com`
password: `1234`

Usuario 2
email: `luis@mail.com`
password: `abcd`

---

## Repositorio GitHub

Repositorio del proyecto:

https://github.com/ChyenAndy87/app-clima-vue-m7
---

## Cómo ejecutar el proyecto

1. Clonar el repositorio

```
git clone https://github.com/ChyenAndy87/app-clima-vue-m7.git
```

2. Entrar a la carpeta del proyecto

```
cd app-clima-vue
```

3. Instalar dependencias

```
npm install
```

4. Ejecutar el servidor de desarrollo

```
npm run dev
```

5. Abrir en el navegador

```
http://localhost:5173
```

---

## Tecnologías utilizadas

* Vue 3
* Vite
* Vue Router
* Vuex
* JavaScript
* HTML
* CSS
