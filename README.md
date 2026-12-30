# MakeItReal: Documento de Diseño Detallado (DDD)

> Proyecto académico desarrollado por el **Grupo B1-3** (1.º Ingeniería Informática) para la Práctica 2. Marca y startup ficticia enfocada en soluciones de Realidad Virtual (VR) y Realidad Aumentada (AR).

- **Web publicada:** https://jorge-alba-martinez.github.io/MakeItReal/
- **Repositorio:** https://github.com/jorge-alba-martinez/MakeItReal
- **Licencia:** ver archivo `LICENSE` en la raíz del repositorio

## Índice

1. [Visión y propuesta de valor](#1-visión-y-propuesta-de-valor)
2. [Diseño del producto](#2-diseño-del-producto)
3. [Equipo y asignación de roles](#3-equipo-y-asignación-de-roles)
4. [Mapa de navegación](#4-mapa-de-navegación)
5. [Arquitectura del repositorio](#5-arquitectura-del-repositorio)
6. [Tecnologías utilizadas](#6-tecnologías-utilizadas)
7. [Selección de socios](#7-selección-de-socios)
8. [Trabajo realizado](#8-trabajo-realizado)
9. [Problemas encontrados](#9-problemas-encontrados)
10. [Conclusiones](#10-conclusiones)

---

## 1. Visión y propuesta de valor

**MakeItReal** plantea una plataforma web corporativa para presentar productos y experiencias XR orientadas a simulación, formación y visualización espacial. El diseño técnico y de producto toma como base los conceptos de la asignatura:

- **Seguimiento y espacialidad:** 6DoF, SLAM y anclajes espaciales para superponer o sustituir entornos con coherencia.
- **Ergonomía y confort:** mitigación de mareos, cinetosis y fatiga visual mediante baja latencia y pausas recomendadas.
- **Transparencia y privacidad:** arquitectura estática del lado del cliente sin persistencia de datos personales en backend; aviso legal, privacidad y condiciones de uso centralizados.

---

## 2. Diseño del producto

**Vision One** es un visor ultraligero que reúne realidad virtual y realidad aumentada en un solo dispositivo. Es el producto principal de la startup y nace del tema que analizamos en la Práctica 1.

**Por qué lo elegimos.** La VR y la AR tienen usos claros en el ocio, el diseño y la formación, pero también limitaciones que frenan su uso diario. Partir de esas limitaciones nos permitió definir un producto concreto.

| Necesidad del usuario | Respuesta de Vision One |
| :--- | :--- |
| Usar el visor durante más tiempo sin cansarse | Peso de 210 g |
| Reducir el mareo | Pantalla de 120 Hz y baja latencia |
| No depender de dos dispositivos | Modos VR y AR en el mismo visor |
| No parar por la batería | Batería modular que se cambia sin apagar el sistema |

**Casos de uso:** gaming, diseño 3D y arquitectura, y simulación médica.

**Planes:**

| Plan | Precio | Para quién |
| :--- | :--- | :--- |
| Standard | $899 | Uso diario, gaming y entretenimiento |
| Pro Edition | $1,299 | Creadores, desarrolladores y empresas |
| Empresas | A consultar | Equipos que necesitan varios visores |

**Modelo de negocio.** La base es la venta del visor. El plan Empresas y el SDK MakeItReal Studio, incluido en la edición Pro, buscan que los ingresos no dependan solo de vender más unidades.

Las especificaciones y los precios son ficticios, igual que la startup.

---

## 3. Equipo y asignación de roles

| Integrante | Rol en la web | Responsabilidades principales |
| :--- | :--- | :--- |
| **Mateo Orozco** | CMO y COO | Comunicación, marca, blog, socios, contacto y coordinación de tareas |
| **Jorge Alba** | CTO | Arquitectura técnica, desarrollo web, coordinación técnica del repo y despliegue |
| **Pablo Fuentes** | CPO y UX/UI Lead | Definición de producto, arquitectura/UX, FAQ y marco legal |
| **Blas Durant** | CEO y CFO | Visión, propuesta de valor, modelo de negocio, planes y precios |

Somos cuatro personas y el enunciado propone siete roles, así que tres de nosotros asumimos dos. Los repartimos según la formación de cada uno y las partes de la web de las que se ha encargado.

- **Blas Durant, CEO y CFO.** Se ocupa de la propuesta de valor, la presentación de la empresa, el modelo de negocio y los precios. Unir ambos roles tiene sentido porque la estrategia y la forma de financiarla se deciden juntas. En la web ha desarrollado la página de inicio y la de la startup.
- **Pablo Fuentes, CPO y UX/UI Lead.** Tiene formación en Desarrollo de Aplicaciones Multiplataforma y experiencia en el diseño de aplicaciones. Define el producto y cuida que la web sea clara. También ha desarrollado las preguntas frecuentes y el marco legal.
- **Jorge Alba, CTO.** Tiene formación en Desarrollo de Aplicaciones Multiplataforma y conocimientos de HTML, CSS y Git. Creó el repositorio, definió la estructura inicial y los estilos globales, y desarrolló la página de producto.
- **Mateo Orozco, CMO y COO.** Tiene formación en Desarrollo de Aplicaciones Web y prácticas en una empresa de comunicación gráfica. Ha desarrollado las páginas que conectan la startup con el exterior, contacto y socios, y las plantillas de los perfiles del equipo.

---

## 4. Mapa de navegación

```mermaid
flowchart TD
    I["Inicio<br/>index.html"]
    I --> P["Producto"]
    I --> S["Startup"]
    I --> E["Equipo"]
    I --> B["Blog"]
    I --> SO["Socios"]
    I --> C["Contacto"]
    I --> F["FAQ y legal"]
    S -->|organigrama| PE["Perfiles personales"]
    E -->|organigrama| PE
    PE --> BD["Blas"]
    PE --> PF["Pablo"]
    PE --> JA["Jorge"]
    PE --> MO["Mateo"]
```

La barra de navegación es la misma en todas las páginas y enlaza a Inicio, Producto, Startup, Equipo, Blog, Socios y Contacto. A FAQ y legal se llega desde la página de inicio y desde el pie de Inicio y Startup.

---

## 5. Arquitectura del repositorio

```text
MakeItReal/
├── css/
│   ├── global.css          # Variables (--mir-*), componentes base y estilos de producto
│   ├── paginas.css         # Barra de navegación y estilos de las páginas interiores
│   └── corporativo.css     # Estilos de inicio, startup, organigrama y perfil de Blas
├── data/
│   └── posts.json          # Reservado para las noticias del blog (vacío)
├── js/
│   ├── contacto.js         # Validación y respuesta del formulario
│   ├── nav-pages.js        # Menú plegable en móvil
│   └── nav.js              # Sin uso (vacío)
├── public/
│   ├── CVs/                # Currículums en PDF
│   ├── img/                # Fotografías del equipo
│   ├── integrantes/        # Perfiles: blas, jorge, mateo y pablo
│   ├── blog.html
│   ├── contacto.html
│   ├── equipo.html         # Integrantes y organigrama
│   ├── faq-legal.html      # FAQ, aviso legal, privacidad y condiciones
│   ├── producto.html
│   ├── socios.html
│   └── startup.html        # Empresa, modelo de negocio y organigrama
├── .gitignore
├── index.html              # Página principal, en la raíz para GitHub Pages
├── LICENSE
└── README.md               # Este documento
```

**Decisiones técnicas principales**

- **Sitio estático:** la web no necesita servidor, así que se puede publicar directamente en GitHub Pages.
- **Rutas relativas:** permiten que los enlaces funcionen igual en local y dentro de `/MakeItReal/`.
- **Variables CSS compartidas:** los colores, las tipografías y los bordes se definen una vez en `global.css`.
- **Barra repetida en cada HTML:** evita depender de JavaScript para mostrar el menú. A cambio, añadir un enlace obliga a editar todas las páginas.

---

## 6. Tecnologías utilizadas

| Tecnología | Para qué la usamos |
| :--- | :--- |
| **HTML5** | Estructura y contenido de las páginas, con etiquetas semánticas |
| **CSS3** | Identidad visual, rejillas con Grid y Flexbox, y adaptación a móvil |
| **JavaScript** | Menú móvil, formulario de contacto y partes interactivas de producto: selector VR/AR, casos de uso y pre-reserva |
| **Tailwind CSS (CDN)** | Maquetación de `producto.html` y `faq-legal.html` |
| **Google Fonts** | Tipografías Inter y Space Grotesk |
| **Git y GitHub** | Control de versiones, ramas y pull requests |
| **GitHub Pages** | Publicación de la web |

**Principales aprendizajes**

- Reutilizar variables y clases CSS ayuda a que páginas hechas por personas distintas parezcan una sola web.
- El navegador puede validar buena parte de un formulario con HTML; JavaScript se encarga de responder al usuario.
- Que algo funcione en local no garantiza que funcione publicado, como explicamos en el apartado 9.

---

## 7. Selección de socios

El ecosistema de Vision One necesita empresas de cuatro ámbitos:

- **Hardware:** componentes y dispositivos que hacen posible el visor.
- **Software:** motores y herramientas para crear experiencias 3D.
- **Contenido:** aplicaciones y juegos que den motivos para usarlo.
- **Uso profesional:** empresas que apliquen la VR y la AR al diseño o la formación.

> **Pendiente:** la página de socios muestra por ahora perfiles de creadores de contenido. Falta incorporar al menos cuatro empresas reales, con su relevancia y el enlace a su web oficial, y explicar aquí por qué se eligió cada una.

---

## 8. Trabajo realizado

Dividimos la web por páginas para que cada persona pudiera avanzar en su parte. Usamos ramas y pull requests en parte del desarrollo.

| Fechas (diciembre de 2026) | Avance | Responsable |
| :--- | :--- | :--- |
| 24 a 26 | Repositorio, estructura inicial, estilos globales y página de producto | Jorge |
| 26 | Contacto, socios, equipo, plantillas de perfiles y menú móvil | Mateo |
| 27 y 28 | FAQ, marco legal y perfil de Pablo | Pablo |
| 29 | Inicio, startup y barra de navegación común | Blas |
| 27 a 30 | Perfiles, currículums y documentación | Todo el equipo |

El detalle de cada contribución está en el historial de Git.

---

## 9. Problemas encontrados

| Problema | Solución |
| :--- | :--- |
| Varias páginas cargaban `../CSS/`, pero la carpeta es `css/`. En nuestros ordenadores funcionaba; GitHub Pages distingue mayúsculas y minúsculas. | Escribir todas las rutas igual que los nombres de los archivos. |
| Había enlaces rotos a perfiles y currículums porque el nombre del archivo no coincidía. | Revisar los enlaces y corregir los nombres. |
| Cada página tenía una barra de navegación distinta y desde varias no se podía volver al inicio. | Usar en todas la barra diseñada para la página de producto. |
| Los roles eran distintos según la página. | Acordar un reparto único y aplicarlo en la web y en este documento. |

---

## 10. Conclusiones

**Producto.** Vision One nos permitió convertir un tema amplio en una propuesta concreta, con usuarios, planes y un modelo de negocio.

**Colaboración.** Repartir la web por páginas nos dejó avanzar en paralelo, pero también provocó diferencias entre menús, rutas y roles. En otro proyecto acordaríamos esos puntos antes de empezar a programar.

**Decisiones técnicas.** Un sitio estático es suficiente para lo que pide la práctica y resulta fácil de publicar. Con más páginas, repetir la barra en cada archivo dejaría de ser práctico y convendría generarla desde un único lugar.

**Conocimientos adquiridos.** Hemos practicado HTML, CSS y JavaScript en un proyecto compartido, y hemos comprobado que coordinar el trabajo con Git es tan importante como escribir el código.
