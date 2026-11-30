# Alberto Zompantzi · Portafolio

Portafolio profesional bilingüe para presentar experiencia, formación y proyectos de software verificables.

[![Frontend CI](https://github.com/Alberto-Zompantzi/Portfolio/actions/workflows/frontend-ci.yml/badge.svg?branch=main)](https://github.com/Alberto-Zompantzi/Portfolio/actions/workflows/frontend-ci.yml) · [Abrir sitio en producción](https://albertozompantzi-portfolio.pages.dev/) · [English](https://albertozompantzi-portfolio.pages.dev/en/)

## En esta guía

- [Perfil y contenido](#perfil-y-contenido)
- [Proyectos](#proyectos)
- [Experiencia de usuario](#experiencia-de-usuario)
- [Arquitectura](#arquitectura)
- [Tecnologías](#tecnologías)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Desarrollo local](#desarrollo-local)
- [Validación](#validación)
- [Publicación](#publicación)
- [Documentación del proyecto](#documentación-del-proyecto)

## Perfil y contenido

La página está dirigida a reclutadores y equipos técnicos. El contenido está disponible en español (`/`) e inglés (`/en`) y conserva su lectura inicial sin JavaScript para indexación y sistemas ATS. El CV descargable es únicamente el español.

## Proyectos

El catálogo muestra las fichas técnicas en el HTML inicial y prioriza los proyectos en este orden:

1. **MediFlow** — prototipo para organizar documentos clínicos y revisión humana.
2. **Tzompcomer B2B** — catálogo de comercio con carrito y operación de productos.
3. **DivertiKids** — catálogo de actividades, paquetes y reservaciones.
4. **FinShield AI** — agente RAG con referencias a sus fuentes.
5. **Automatización editorial con n8n** — flujo personal documentado sin publicar su configuración.
6. **Sunnyside Boutique**.
7. **Casa Zompantzi**.

Los enlaces visibles se limitan a repositorios y sitios cuya publicación está verificada en [`PROJECT_VERIFICATION.md`](docs/product/PROJECT_VERIFICATION.md).

## Experiencia de usuario

- Interfaz estática responsive con diseño editorial y Plus Jakarta Sans.
- Filtros y fichas en modal como mejora progresiva; el contenido completo sigue visible sin JavaScript.
- Marquee de tecnologías con texto indexable, pausa accesible y soporte para movimiento reducido.
- Halo multicolor que sigue el puntero en escritorio; se desactiva en táctil y con `prefers-reduced-motion`.
- Formulario localizado con validación, estados, aviso de privacidad y honeypot solo cliente.

## Arquitectura

```mermaid
flowchart LR
  D[Contenido estático tipado] --> N[Next.js · exportación estática]
  N --> O[frontend/out]
  O --> P[Cloudflare Pages]
  P --> V[Navegador y lectores ATS]
  V --> I[ImageKit · imágenes y CV español]
  V -->|POST /api/v1/contactos| B[Backend Spring Boot · Render]
```

La exportación estática no requiere un runtime de Next.js. `NEXT_PUBLIC_API_BASE_URL` se incorpora durante el build y debe apuntar al servicio backend configurado para el entorno. No es un secreto; no guardes `.env.local` en Git.

## Tecnologías

| Área | Tecnologías |
| --- | --- |
| Frontend | Next.js, React, TypeScript, CSS Modules |
| API | Java 21, Spring Boot, Gradle |
| Persistencia | PostgreSQL |
| Publicación web | Cloudflare Pages |
| Medios | ImageKit |
| Calidad | Biome, TypeScript, Playwright |

## Estructura del repositorio

```text
frontend/       Sitio estático, contenido y formulario de contacto
backend/        API de contacto y persistencia existente
docs/           Producto, arquitectura, ADR, medios y diseño
.github/        Integración continua
```

El backend mantiene su ownership, las rutas y los contratos v1.0 definidos en `docs/api/openapi.yaml` y `docs/architecture/`.

## Desarrollo local

**Requisitos:** Node.js 20.9 o posterior, Corepack y pnpm 12.21. Java 21 y PostgreSQL son necesarios si también se ejecuta el backend.

```powershell
git clone https://github.com/Alberto-Zompantzi/Portfolio.git
Set-Location Portfolio/frontend
corepack enable
pnpm install --frozen-lockfile
Copy-Item .env.example .env.local
pnpm dev
```

El frontend abre en `http://localhost:3000`. Para habilitar el envío local, deja `NEXT_PUBLIC_API_BASE_URL=http://localhost:8080` en `frontend/.env.local` e inicia el servicio backend con sus variables de desarrollo:

```powershell
Set-Location ../backend
Copy-Item .env.example .env
./gradlew.bat bootRun
```

La API necesita una base de datos PostgreSQL disponible. Consulta [`backend/README.md`](backend/README.md) para su configuración. El sitio y su catálogo pueden revisarse sin iniciar el backend.

## Validación

Desde `frontend/`:

```powershell
pnpm lint
pnpm typecheck
pnpm test:e2e
pnpm build
```

`pnpm build` genera `frontend/out` y verifica rutas localizadas, CV, SEO, fichas completas, enlaces aprobados e iconos locales.

## Publicación

Cloudflare Pages sirve la exportación del frontend. Configuración esperada:

| Ajuste | Valor |
| --- | --- |
| Directorio raíz | `frontend` |
| Comando de build | `pnpm build` |
| Directorio de salida | `out` |
| Rama de producción | `main` |
| Variable pública de build | `NEXT_PUBLIC_API_BASE_URL` |

Para publicar una compilación manual con Wrangler, autentícate primero y ejecuta desde `frontend/`:

```powershell
pnpm build
pnpm exec wrangler pages deploy out --project-name albertozompantzi-portfolio --branch main
```

El servicio backend conserva la URL pública actual cuando se migra su fuente a `Portfolio/backend`. El cambio de fuente y la allowlist CORS requieren configurar Render y verificar `FRONTEND_ORIGIN`; los pasos y comprobaciones están en [`docs/ops/render-handoff.md`](docs/ops/render-handoff.md).

## Documentación del proyecto

- [Sistema visual y accesibilidad](DESIGN.md)
- [Brief](docs/product/BRIEF.md) · [PRD](docs/product/PRD.md) · [Roadmap](docs/product/ROADMAP.md)
- [Arquitectura](docs/architecture/ARCHITECTURE.md) · [Modelo de datos](docs/architecture/DATA_MODEL.md) · [OpenAPI](docs/api/openapi.yaml)
- [Inventario de medios](docs/product/MEDIA_ASSETS.md) · [Verificación de proyectos](docs/product/PROJECT_VERIFICATION.md)
- [Decisiones de arquitectura](docs/architecture/adr/)
