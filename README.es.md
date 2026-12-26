# React: De los conceptos básicos a proyectos reales – Listados de código

[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Deutsch](README.de.md) | Español

## Sobre este libro

*React: From Basics to Real-World Projects* es una guía completa y moderna para el desarrollo front-end basada en React 19 + TypeScript. Desde la primera línea de código te acompaña hasta publicar por tu cuenta proyectos front-end de nivel empresarial. El stack tecnológico está fijado de principio a fin en React 19.x + TypeScript 5.x, con React Router 7 para el enrutamiento, un tratamiento exhaustivo de Context + Zustand para la gestión de estado, Tailwind CSS 4 para los estilos, Vite para la compilación y Vitest + React Testing Library para las pruebas; además, cubre por completo las nuevas capacidades de React 19, incluidas Server Components, Actions, la API `use` y el React Compiler.

Los 42 capítulos se despliegan a lo largo de cuatro arcos de aprendizaje. El arco de fundamentos construye el modelo mental basado en componentes «UI = f(state)». El arco intermedio cubre en profundidad los Hooks principales (incluidos temas divisorios como la trampa de cierre de useEffect) y la integración con TypeScript. El arco de habilidades integrales aborda enrutamiento, selección de gestión de estado, límites de error, optimización de rendimiento y pruebas de componentes. El arco de proyectos entrega dos proyectos de nivel empresarial de principio a fin: un sistema de gestión de laboratorio de ingeniería de la construcción y una plataforma de identidad SaaS multiinquilino y multiaplicación. Cada capítulo produce resultados ejecutables, y cada elección tecnológica viene acompañada de una discusión sobre cuándo encaja y qué compromisos implica.

Si conoces HTML/CSS básico y algo de JavaScript, y quieres dominar React de forma sistemática hasta poder entregar proyectos de nivel empresarial por tu cuenta, este libro es para ti: quienes buscan empleo para entrar o acaban de pasar al trabajo front-end, ingenieros a los que se les pide aprender React en el trabajo, desarrolladores con bases de código en React 18 o anterior que quieren actualizar a React 19, y desarrolladores independientes o equipos pequeños que necesitan encargarse solos de todo el flujo de desarrollo a despliegue.

## Aspectos destacados

**Primero, marcos de decisión en lugar de recetas.** Para cada elección tecnológica —useState / useReducer / Zustand, CSR / SSR / RSC, enfoques de estilos y pruebas— el libro ofrece criterios explícitos sobre «cuándo usarlo y por qué», de modo que al terminar puedas justificar tus propias decisiones en cualquier selección en lugar de memorizar buenas prácticas.

**Segundo, enseñanza basada en contraejemplos.** Cada capítulo de fundamentos incluye contraejemplos: primero muestra código incorrecto y lo ejecuta para demostrar el fallo, luego anota las líneas clave para explicar exactamente por qué está mal y, por último, presenta la versión correcta, construyendo intuición de ingeniería antes de caer en la trampa.

**Tercero, TypeScript First.** El código lleva anotaciones de tipo de TypeScript desde el capítulo 4, y el capítulo 16 cubre el sistema de tipos completo: componentes genéricos, el operador `satisfies` y más. El pensamiento guiado por tipos recorre todo el libro en lugar de aparecer como un añadido tipo apéndice.

**Cuarto, dos proyectos finales de nivel empresarial.** Los dos estudios de caso de la parte 4 están a la altura de encargos reales: el sistema de gestión de laboratorio cubre un motor de flujos de inspección y la entrega de pruebas, mientras que la plataforma de identidad SaaS multiinquilino y multiaplicación cubre multitenencia, RBAC y SSO. Al terminar tendrás dos piezas de portafolio que podrás incluir en tu currículum.

## Repositorios de ejemplo

| Repositorio | Descripción |
| :--- | :--- |
| [lab-management-system-react](https://github.com/zcqiand/lab-management-system-react) @ v0.3.29-20260924 | Un proyecto React 19.2 + TypeScript 5.7 + Vite 8.2 con enrutamiento React Router 7.9, gestión de estado React Query 5 + Context, una capa de datos de cliente axios generada por orval (OpenAPI), una interfaz shadcn/ui + Tailwind 4 con tokens semánticos, pruebas Vitest 4 + RTL y una única URL de backend controlada por variables de entorno |
| [saas-identity-platform-react](https://github.com/zcqiand/saas-identity-platform-react) @ v0.3.44-20260925 | Un proyecto React 19 + TypeScript 5.7 + Vite 6 con enrutamiento React Router 7, gestión de estado React Query 5 + Context, una capa de datos de cliente axios generada por orval (OpenAPI), una interfaz shadcn/ui + Tailwind 4 con tokens semánticos, pruebas Vitest 2.1 + RTL y MSW 2.7 para simulación de API |

> Los repositorios de ejemplo acompañantes son proyectos independientes y ejecutables, con etiquetas congeladas, suites de pruebas completas y CI: clónalos y ejecútalos.

## Sobre los listados de código

Todos los listados de código del libro están reunidos en este directorio y se corresponden con los bloques titulados «Code Listing N-M» del manuscrito.

### Entorno de ejecución

```bash
# Los listados de código de este repositorio son fragmentos .tsx/.ts y requieren Node.js 18+ y npm; se recomienda ejecutarlos dentro de un proyecto Vite
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
# Copia los archivos de listado correspondientes desde src/ de este repositorio a src/ y luego inicia el servidor de desarrollo para ver los resultados
npm run dev
```

### Estructura de directorios

```
src/
├── 代码清单1-* … 代码清单41-*   # Capítulos 1-41, 352 archivos de listado en total (nombrados como «代码清单N-M_ 描述.扩展名»)
└── extracted_code_manifest.json   # Índice de todos los listados (title/lang/chapter_file/line/extracted_file/source)
```
