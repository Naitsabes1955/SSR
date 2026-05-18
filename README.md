# SSR + Hidratación en Next.js

Mini proyecto para entender:

- SSR (Server Side Rendering)
- Hidratación (Hydration)
- Diferencia entre componentes de servidor y cliente

---

# Crear el proyecto

```bash
npx create-next-app@latest next-ssr-hydration-demo --typescript
```

# Instalar y ejecutar

Entrar al proyecto:

```bash
cd next-ssr-hydration-demo
```

Ejecutar:

```bash
npm run dev
```

Abrir en el navegador:

```txt
http://localhost:3000
```

---

# Estructura del proyecto

```txt
app/
│
├── components/
│   ├── Clock.tsx
│   └── Counter.tsx
│
├── page.tsx
├── layout.tsx
└── globals.css
```

---

# ¿Qué es SSR?

SSR significa:

```txt
Server Side Rendering
```

Consiste en generar el HTML en el servidor antes de enviarlo al navegador.

---

# ¿Qué pasa en este proyecto?

En:

```tsx
app/page.tsx
```

tenemos:

```tsx
const serverTime = new Date().toLocaleTimeString();
```

Ese código se ejecuta en el servidor.

Luego Next.js genera HTML como:

```html
<p>10:30:15 AM</p>
```

y lo envía ya renderizado al navegador.

---

# Ventajas del SSR

- Mejor SEO
- La página carga más rápido
- El usuario ve contenido inmediatamente
- Mejor rendimiento percibido

---

# ¿Qué es la hidratación?

La hidratación ocurre cuando React en el navegador:

1. Recibe HTML generado por el servidor
2. Reconstruye el árbol de componentes
3. Conecta eventos y estados interactivos

---

# Ejemplo de hidratación

El componente:

```tsx
Counter.tsx
```

usa:

```tsx
"use client";
```

Eso significa:

- se ejecuta en el navegador
- necesita JavaScript del cliente
- React debe hidratarlo

---

# ¿Qué hace React durante la hidratación?

React conecta:

```tsx
onClick={() => setCount(count + 1)}
```

y activa:

```tsx
useState()
```

Antes de hidratar:

- el botón existe
- pero no funciona

Después de hidratar:

- el botón funciona
- el contador cambia

---

# Flujo completo del proyecto

## 1. Renderizado en servidor

Next.js ejecuta:

```tsx
HomePage()
```

y genera HTML.

---

## 2. El navegador recibe HTML listo

El usuario ya puede ver:

- título
- hora
- botón
- contador

aunque React todavía no esté activo.

---

## 3. Hidratación

React carga en el navegador y conecta:

- eventos
- estado
- interactividad

Ahora el botón funciona.

---

# Diferencia entre SSR y CSR

## SSR

```txt
Server Side Rendering
```

El HTML se genera en el servidor.

### Ventajas

- SEO
- carga inicial rápida
- contenido inmediato

---

## CSR

```txt
Client Side Rendering
```

Todo se renderiza en el navegador usando JavaScript.

### Ventajas

- aplicaciones muy interactivas

### Desventajas

- peor SEO
- pantalla vacía inicialmente
- depende más del navegador

---

# Componentes de servidor y cliente

## Server Component

```tsx
Clock.tsx
```

Renderizado en el servidor.

No usa:

- useState
- eventos
- useEffect

---

## Client Component

```tsx
Counter.tsx
```

Usa:

- useState
- eventos
- hidratación

Por eso necesita:

```tsx
"use client";
```

---

# Cómo comprobar el SSR

Abre:

```txt
View Page Source
```

Verás la hora renderizada directamente en el HTML.

Eso demuestra que el servidor generó el contenido.

---

# Cómo comprobar la hidratación

1. Desactiva JavaScript en el navegador
2. Recarga la página

Resultado:

- la hora sigue apareciendo
- el botón deja de funcionar

Eso demuestra:

- SSR sí ocurrió
- pero la hidratación no pudo ejecutarse

---

# Conceptos importantes

## "use client"

Marca un componente para ejecutarse en el navegador.

---

## Server Components

Son el comportamiento por defecto en App Router.

Se renderizan en el servidor.

---

## Client Components

Se hidratan en el navegador y permiten interacción.

---

# Resultado final

Este mini proyecto demuestra:

- SSR en Next.js
- HTML generado en servidor
- hidratación de React
- componentes server/client
- interactividad en cliente

Es una base excelente para entender cómo funciona internamente Next.js con React moderno.