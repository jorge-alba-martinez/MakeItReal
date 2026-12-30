# MakeItReal
# MakeItReal — Documento de Diseño Detallado (DDD)

> Proyecto académico desarrollado por el **Grupo B1-3** (1.º Ingeniería Informática) para la Práctica 2. Marca y startup ficticia enfocada en soluciones de Realidad Virtual (VR) y Realidad Aumentada (AR).

- **Repositorio:** https://github.com/jorge-alba-martinez/MakeItReal
- **Rama de documentación activa:** `docs/pablo-ddd-readme`
- **Licencia:** ver archivo `LICENSE` en la raíz del repositorio

---

## 1. Visión y propuesta de valor

**MakeItReal** plantea una plataforma web corporativa para presentar productos y experiencias XR orientadas a simulación, formación y visualización espacial. El diseño técnico y de producto toma como base los conceptos de la asignatura:

- **Seguimiento y espacialidad:** 6DoF, SLAM y anclajes espaciales para superponer o sustituir entornos con coherencia.
- **Ergonomía y confort:** mitigación de mareos, cinetosis y fatiga visual mediante baja latencia y pausas recomendadas.
- **Transparencia y privacidad:** arquitectura estática del lado del cliente sin persistencia de datos personales en backend; aviso legal, privacidad y condiciones de uso centralizados.

---

## 2. Equipo y roles

| Integrante | Rol en la web | Responsabilidades principales |
| :--- | :--- | :--- |
| **Mateo Orozco** | Desarrollo web y tecnología | Desarrollo tecnológico y mantenimiento de la plataforma digital |
| **Jorge Alba** | Dirección creativa y UX/UI | Diseño visual, experiencia de usuario y coordinación técnica del repo |
| **Pablo Fuentes** | CPO y UX/UI Lead | Definición de producto, arquitectura/UX, FAQ y marco legal |
| **Blas Durant** | Marketing y comunicación | Comunicación, identidad de marca y colaboraciones |

---

## 3. Arquitectura del repositorio

```text
MakeItReal/
├── css/
│   ├── corporativo.css     # Estilos corporativos complementarios
│   ├── global.css          # Estilos base compartidos y variables (--mir-*)
│   └── paginas.css         # Estilos específicos de páginas interiores y perfiles
├── data/
│   └── posts.json          # Datos estructurados para el blog / novedades
├── js/
│   ├── contacto.js         # Validación y retroalimentación del formulario en cliente
│   ├── nav-pages.js        # Comportamiento de navegación en vistas secundarias
│   └── nav.js              # Navegación principal
├── public/
│   ├── CVs/
│   │   └── CV_MateoOrozco.pdf
│   ├── img/
│   │   ├── jorge.jpg
│   │   └── mateo.jpg
│   ├── integrantes/
│   │   ├── blas.html
│   │   ├── jorge.html
│   │   ├── mateo.html
│   │   └── pablo.html
│   ├── blog.html
│   ├── contacto.html
│   ├── equipo.html
│   ├── faq-legal.html      # Centro de FAQ, aviso legal, privacidad y condiciones
│   ├── producto.html
│   ├── socios.html
│   └── startup.html
├── .gitignore
├── index.html              # Landing page en la raíz para GitHub Pages
├── LICENSE
└── README.md               # Documento de Diseño Detallado (DDD)