# Verificación de proyectos y textos publicables — Issue #5

Revisión realizada el **2026-11-23** para cerrar D-04a/D-04b. La visibilidad se comprobó en GitHub mediante el campo de visibilidad del repositorio; cada destino de repositorio que se autoriza abajo resuelve a un proyecto concreto de la cuenta `Alberto-Zompantzi`.

## Vía verificable y decisión de enlace

| Proyecto | Evidencia observada | Vía verificable | Decisión de enlace público |
| --- | --- | --- | --- |
| Tzompcomer | [`Alberto-Zompantzi/Tzompcomer`](https://github.com/Alberto-Zompantzi/Tzompcomer), GitHub `visibility=public` | Repositorio público; el Brief también registra `https://tzompcomer.pages.dev/` como producción | Publicar enlace al repositorio y a la URL de producción ya declarada. No enlazar backend. |
| MediFlow | [`Alberto-Zompantzi/MediFlow`](https://github.com/Alberto-Zompantzi/MediFlow), GitHub `visibility=public` | Repositorio público | Publicar enlace al repositorio. No hay URL de producción confirmada; omitirla. No enlazar hosts, APIs ni servicios internos. |
| DivertiKids | [`Alberto-Zompantzi/divertikids-frontend`](https://github.com/Alberto-Zompantzi/divertikids-frontend), GitHub `visibility=public` | Repositorio público de frontend | Publicar solo el enlace al repositorio frontend. No enlazar el repositorio backend ni una URL de producción no confirmada. |
| Casa Zompantzi | [`Alberto-Zompantzi/Casa--Zompantzi`](https://github.com/Alberto-Zompantzi/Casa--Zompantzi), GitHub `visibility=public` | Repositorio público | Publicar enlace al repositorio. No hay URL de producción confirmada; omitirla. |
| Sunnyside Boutique | [`Alberto-Zompantzi/Sunnyside`](https://github.com/Alberto-Zompantzi/Sunnyside), GitHub `visibility=public` | Repositorio público | Publicar enlace al repositorio. No hay URL de producción confirmada; omitirla. |
| Automatización n8n | Texto de presentación local revisado; el `.json` de workflow no está presente en `Información faltante/` | Descripción de alto nivel y captura sanitizada; no se publica código | No publicar enlace a repositorio, workflow, URL externa ni servicios internos. |

Los repositorios de cada proyecto aparecieron con visibilidad `public` en la consulta. La revisión no afirma que sus ramas o despliegues estén libres de contenido sensible; este registro decide qué destinos puede mostrar el portafolio y mantiene los enlaces fuera del alcance excluidos.

## Extensión de alcance para FinShield — Issue #22

Revisión realizada el **2026-11-28** tras la decisión explícita del propietario de incluir FinShield AI en el catálogo. El repositorio [`Alberto-Zompantzi/nexus-ai-agent`](https://github.com/Alberto-Zompantzi/nexus-ai-agent) aparece como público. Su README documenta una aplicación RAG con interfaz Streamlit y referencias a fuentes. La captura `finshield` fue proporcionada por el propietario y su URL de ImageKit respondió HTTP 200 con `Content-Type: image/png`.

**ES:** FinShield AI es un agente RAG que consulta documentación financiera y presenta respuestas con referencias a sus fuentes.

**EN:** FinShield AI is a RAG agent that searches financial documentation and presents answers with references to their sources.

Publicar únicamente el repositorio público. No se incorpora una URL de producción: la referencia IP/HTTP del README no se ha confirmado como destino aprobado para el catálogo. La descripción evita afirmar cumplimiento regulatorio certificado, resultados, uso productivo o disponibilidad operacional.

## Texto de MediFlow revisado

**ES:** MediFlow es un prototipo que procesa documentos y ayuda a organizar la información extraída para su revisión por una persona. La solución separa la interfaz, el procesamiento del servicio y la asistencia de IA; las decisiones que requieren validación permanecen sujetas a revisión humana.

**EN:** MediFlow is a prototype that processes documents and helps organize extracted information for human review. The solution separates the interface, service processing, and AI assistance; decisions that require validation remain subject to human review.

La copia omite nombres de pacientes, profesionales, equipos y organizaciones; ejemplos clínicos; endpoints y nombres de campos internos; hosts, rutas, identificadores, almacenamiento y detalles de despliegue; credenciales; así como parámetros operativos que no hacen falta para describir el proyecto. No incluye resultados numéricos ni atribuye uso en producción.

## Texto de Automatización n8n revisado

**ES:** Flujo personal de apoyo editorial que recopila noticias de tecnología, prepara resúmenes y borradores para una publicación, y deja la decisión de publicar bajo control humano.

**EN:** A personal editorial workflow that gathers technology news, prepares summaries and draft posts, and keeps the publishing decision under human control.

La copia omite cuentas, direcciones de correo, URLs de webhooks, IDs, prompts, payloads y detalles de configuración. También omite el ahorro de tiempo y la frecuencia declarados en el borrador porque no se corroboran con el workflow. El `.json` no está en el checkout, por lo que no se afirman disparadores, integraciones ni tecnologías concretas a partir de él. No se publica código, repositorio ni enlace externo, de acuerdo con el Brief.

## Límites de esta comprobación

- Se comprobó visibilidad pública de repositorios; no se revisó la totalidad de su historial ni se certificó su contenido.
- La decisión de producción de cada proyecto se limita a las URLs confirmadas en el Brief. No se infieren dominios a partir de nombres de proyecto.
- Los textos anteriores son las únicas copias autorizadas por esta revisión. Los insumos locales sin sanitizar no deben copiarse al código, a documentación pública ni a logs.
- Para n8n, el archivo `.json` de origen no estaba disponible. Cualquier afirmación sobre el comportamiento exacto del flujo, integraciones o stack requiere contrastar ese insumo antes de ampliarse.

## Puerta de aceptación HU-10 — rediseño visual — Issue #69

Revisión realizada el **2026-11-29** para integrar la reconstrucción visual de la referencia de Paula Reixach, con contenido y activos propios de Alberto, en `main`.

| Punto | Evidencia | Resultado |
| --- | --- | --- |
| 1. HTML estático y detalle ATS | `pnpm test:e2e` comprueba el catálogo completo con JavaScript desactivado en `/` y `/en`; `pnpm build` verifica las rutas prerenderizadas. | Aprobado |
| 2. CV español | El enlace aparece solo en `/`; la URL de ImageKit responde HTTP 200. Extracción con `pypdf`: 1 página y 3,600 caracteres seleccionables. | Aprobado |
| 3. Secretos, binarios y material local | `gitleaks` analizó 67 commits; el único hallazgo fue un falso positivo histórico (`JPA/Hibernate`) en `frontend/src/i18n/index.ts`, excluido mediante baseline temporal y reescaneado sin hallazgos nuevos. No hay archivos `Información faltante/` rastreados. El inventario del producto frontend contiene solo los nueve SVG Devicon aprobados; las muestras binarias dentro de `.agents/skills`, `.cursor/skills`, `.gemini/antigravity/skills` y `.trae/skills` pertenecen a las skills de autoría, no se publican en `frontend/out/` y se conservan porque sus instrucciones y demos las usan. | Aprobado para medios del producto; recursos de skills inventariados |
| 4. Rutas locales prohibidas | Búsqueda de `frontend/public/imagenes/` sobre el código fuente. | Cero coincidencias |
| 5. Medios externos | Las diez URLs registradas en `media.ts`, incluido el CV, responden HTTP 200. | Aprobado |
| 6. Enlaces publicados | `pnpm build` ejecuta `verify-static-export.mjs`, que comprueba los enlaces permitidos por proyecto y excluye backend/Render y destinos externos de n8n. | Aprobado |
| 7. Texto provisional | `verify-static-export.mjs` comprueba las rutas exportadas; no se encuentra `PENDIENTE` en `frontend/out/`. | Cero coincidencias |
| 8. Formulario y CORS | Desde el origen Pages, el preflight respondió 200 con allowlist exacta; el origen ajeno recibió 403 sin `Access-Control-Allow-Origin`. Un envío sintético de aceptación desde el origen Pages respondió 201. | Aprobado |
| 9. Marquee | Hay nombre visible junto a cada uno de los nueve SVG locales; el build verifica que cada icono pese ≤15 KB. | Aprobado |

**Validaciones locales:** `pnpm lint`, `pnpm typecheck`, `pnpm test:e2e` (10 escenarios), `pnpm build` y `git diff --check`, todas aprobadas. **CI:** check `Lint, types, and static export` aprobado en la PR #70. La huella histórica `JPA/Hibernate` es texto de tecnologías, no una credencial; el informe completo se conserva fuera de Git para no versionar resultados con valores sensibles.
