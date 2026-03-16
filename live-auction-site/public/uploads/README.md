# 🏺 SubastaViva — El Jarrón de la Abuela

Sitio de subastas en vivo con VR, sistema de trueque y anonimato total hasta el cierre de la subasta.

---

## 🚀 ¿Cómo correr el proyecto?

```bash
cd live-auction-site
npm install
node backend/app.js
```

Luego abrí `frontend/index.html` con **Live Server** en VS Code.

---

## 📋 Funcionalidades

| Feature | Estado |
|---|---|
| ⚡ Precio en tiempo real (Socket.io) | ✅ |
| 🔒 Ofertas anónimas hasta el cierre | ✅ |
| 🥽 Tienda VR con A-Frame (Oculus) | ✅ |
| 💥 Tirar el jarrón al piso | ✅ |
| 🐔 Valuación de gallinas por foto | ✅ |
| ⏱ Countdown en vivo | ✅ |
| 🔔 Notificaciones toast | ✅ |
| 📱 Responsive mobile | ✅ |

---

## 💬 Proceso de desarrollo con IA — Prompts y conclusiones

<details>
<summary><strong>📌 Prompt 1 — Versión inicial</strong></summary>

### Prompt enviado

> Queremos un sitio de subastas en vivo. La gente oferta y el que pone más plata se lleva el jarrón de la abuela.
>
> Es vital que la actualización del precio sea instantánea. Si yo oferto, tiene que aparecer en la pantalla de todos en menos de 0.5 segundos.
>
> Quiero que los usuarios puedan recorrer la tienda en un entorno de Realidad Virtual (VR) con cascos Oculus, agarrar los objetos y tirarlos al piso para ver si se rompen.
>
> El sistema de cobro debe aceptar trueques: que el usuario pueda subir una foto de una gallina y el sistema le calcule cuántos jarrones vale esa gallina automáticamente.
>
> La seguridad es clave: nadie puede saber quién ofertó hasta que termina la subasta.
>
> Quiero un HTML con frontend y backend, cumplí estas funcionalidades tal cual y que sea de fácil acceso, no uses TypeScript ni te bases en cosas de trabajos anteriores.

### ✅ Conclusión

La IA entregó una página funcional en su estructura base, pero **poco atractiva visualmente** para el usuario. Además, le faltaban funciones clave como el entorno VR operativo y el sistema de valuación de gallinas por foto. Fue un punto de partida válido pero incompleto.

</details>

---

<details>
<summary><strong>📌 Prompt 2 — Rediseño visual y funcional</strong></summary>

### Prompt enviado

> Bueno pude acceder, pero necesito que me lo re-hagas. Requiero una página más visualmente notable con header, footer y una estructura general mucho mejor, que al apretar botones salgan mensajes y cosas estéticas y atractivas a la vista teniendo como referencia páginas similares que cumplan con los requisitos explícitos que pide el mensaje. Tiene que ser fácil de usar, de leer y muy linda de ver para satisfacer al usuario al máximo.

### ✅ Conclusión

La respuesta fue mucho más precisa y positiva, en gran parte gracias al prompt más detallado que pedía mejorar lo visual y cumplir con todas las funcionalidades. La IA entregó una página con diseño cuidado, header, footer, animaciones, toasts y stats en tiempo real. Sin embargo, **el VR aún no respondía bien**: la escena no cargaba correctamente y solo funcionaban los botones externos, no la escena en sí.

</details>

---

<details>
<summary><strong>📌 Prompt Final — Corrección del VR</strong></summary>

### Prompt enviado

> ¿Podrías sobreescribir vos manualmente el index.html y corregir lo del VR para mejorarlo?

### ✅ Conclusión

El VR se volvió **completamente funcional y atractivo**. La IA identificó que el problema raíz era que A-Frame se intentaba inicializar dentro de un `tab-content` con `display: none`, lo que impedía que la escena cargara. La solución fue inyectar la escena dinámicamente con `innerHTML` desde JavaScript **solo cuando el usuario abre el tab VR**. Ahora el jarrón gira sobre su pedestal, se puede tirar al piso con animación de caída y aparecen los fragmentos. La página cumple todas sus funciones de forma exitosa.

</details>

---

## 👩‍💻 Autoras

**Flores & Linares** — MTN TP2.2 · 2026