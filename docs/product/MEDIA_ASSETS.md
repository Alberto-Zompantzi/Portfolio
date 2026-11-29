# Inventario de medios públicos

Inventario documental de URLs externas consumidas por `frontend/src/config/media.ts`. Solo contiene referencias públicas; los binarios permanecen en ImageKit y no se guardan en Git.

## Capturas de proyectos (D-03)

| Activo | URL pública verificada | Content-Type | Respuesta |
| --- | --- | --- | --- |
| FinShield AI | [PNG en ImageKit](https://ik.imagekit.io/seefqe4nn/Portfolio/finshield) | `image/png` | HTTP 200 (2026-11-28) |
| Tzompcomer | [JPEG en ImageKit](https://ik.imagekit.io/seefqe4nn/Portfolio/tzompcomer) | `image/jpeg` | HTTP 200 (2026-11-28) |
| DivertiKids | [JPEG en ImageKit](https://ik.imagekit.io/seefqe4nn/Portfolio/divertikids) | `image/jpeg` | HTTP 200 (2026-11-28) |
| Casa Zompantzi | [JPEG en ImageKit](https://ik.imagekit.io/seefqe4nn/Portfolio/casazompantzi) | `image/jpeg` | HTTP 200 (2026-11-28) |
| Sunnyside Boutique | [JPEG en ImageKit](https://ik.imagekit.io/seefqe4nn/Portfolio/sunnyside) | `image/jpeg` | HTTP 200 (2026-11-28) |
| MediFlow | [PNG fijo en ImageKit](https://ik.imagekit.io/seefqe4nn/Portfolio/Mediflow.png?tr=f-png&updatedAt=1795494088794) | `image/png` | HTTP 200 |
| Automatización LinkedIn | [JPG en ImageKit](https://ik.imagekit.io/seefqe4nn/Portfolio/automatizaci%C3%B3n%20presencial%20LinkedIn.jpg?updatedAt=1795494087541) | `image/jpeg` | HTTP 200 |

ImageKit entregó la URL original de MediFlow como `image/jpeg` por optimización automática. La URL documentada fuerza `f-png`; la respuesta comprobada es `image/png`. Si se cambia la URL o su configuración, repetir la comprobación de estado y MIME.

## CV (D-06)

| Idioma | URL pública verificada | Content-Type | Verificación |
| --- | --- | --- | --- |
| Español | [CV PDF en ImageKit](https://ik.imagekit.io/seefqe4nn/Portfolio/CV%20Alberto%20Zompantzi%20Full%20Stack.pdf?updatedAt=1795494475254) | `application/pdf` | HTTP 200; PDF de una página con texto seleccionable (URL verificada el 2026-11-25; extracción: 3,600 caracteres) |

Solo `/` ofrece la descarga del CV. `/en` no muestra una opción de CV y no se publica ni se infiere una versión en inglés.

## Identidad visual (D-03)

| Activo | URL pública verificada | Content-Type | Respuesta |
| --- | --- | --- | --- |
| Logo | [WebP en ImageKit](https://ik.imagekit.io/seefqe4nn/Portfolio/Logo.webp?tr=f-webp) | `image/webp` | HTTP 200 |
| Foto de perfil | [JPEG en ImageKit](https://ik.imagekit.io/seefqe4nn/Portfolio/profilephoto.jpeg) | `image/jpeg` | HTTP 200 |

La URL original del logo respondió como `image/jpeg` pese a la extensión `.webp`; la URL documentada fuerza el formato `f-webp` y se verificó como `image/webp`. Repetir la comprobación de estado y MIME si cambia la URL o su configuración.

## Iconos de tecnologías

Los SVG locales de `frontend/public/icons/devicon-v2.16.0/` proceden de Devicon v2.16.0, licencia MIT. La selección incluye React, TypeScript, Next.js, Java, Spring, PostgreSQL, Python, Docker y Cloudflare. Cada archivo se valida durante el build contra el máximo aprobado de 15 KB; los nombres de las tecnologías siguen visibles como texto aunque un icono falle.
