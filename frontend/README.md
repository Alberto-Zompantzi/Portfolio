# Frontend

Interfaz personal en Next.js App Router, publicada como exportación estática en Cloudflare Pages. El contenido tipado y la experiencia progresiva viven en `src/`; no se necesita un servidor Next.js en producción.

## Desarrollo local

Requisitos: Node.js 20.9 o posterior y pnpm 12.21.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abre `http://localhost:3000`. Para revisar el código y generar el sitio estático:

```sh
pnpm lint
pnpm typecheck
pnpm test:e2e
pnpm build
```

`pnpm build` también ejecuta `scripts/verify-static-export.mjs`, que comprueba las páginas `/` y `/en/`, metadatos, sitemap, CV español y contenido prioritario.

## Cloudflare Pages

El proyecto `albertozompantzi-portfolio` publica la rama `main`. Configuración del monorepo:

| Ajuste                 | Valor                                      |
| ---------------------- | ------------------------------------------ |
| Root directory         | `frontend`                                 |
| Build command          | `pnpm build`                               |
| Build output directory | `out`                                      |
| Runtime                | Exportación estática, sin servidor Next.js |

`wrangler.jsonc` define el destino local y headers. Para subir manualmente el artefacto ya construido:

```sh
pnpm exec wrangler pages deploy out --project-name albertozompantzi-portfolio --branch main
```

## Contacto y backend

El formulario usa `NEXT_PUBLIC_API_BASE_URL`, incorporado al JavaScript público durante el build. `.env.example` contiene el valor local para desarrollo. No configures una URL de producción hasta que el backend canónico permita el origen de Cloudflare y pase las comprobaciones CORS de salud y preflight.

El handoff para actualizar Render, conservar la URL y validar CORS está en [`docs/ops/render-handoff.md`](../docs/ops/render-handoff.md). La publicación del frontend no cambia ni despliega el backend.

## Detalles de implementación

- El HTML exportado contiene el perfil y los proyectos; el contenido principal sigue disponible si JavaScript no carga.
- El efecto de puntero solo se activa para puntero fino y movimiento permitido. Se desactiva en dispositivos táctiles y con `prefers-reduced-motion`.
- Las fuentes Plus Jakarta Sans y JetBrains Mono se cargan desde Google Fonts; el sistema conserva alternativas locales.
- `images.unoptimized: true` es necesario para que Next.js exporte imágenes sin un optimizador en servidor.
