# ADR-0007: FinShield y mockups de proyectos en el catálogo

- **Estado:** Aceptado
- **Fecha:** 2026-11-28
- **Decidido por:** Propietario del producto
- **Issue:** #22

## Contexto

El propietario amplió explícitamente el catálogo de Fila 5b para incluir FinShield AI y autorizó el uso de las capturas existentes del portfolio anterior como imágenes de proyecto. Las siete fichas deben seguir presentes en el HTML estático de `/` y `/en`, y todas las imágenes se sirven desde ImageKit.

El repositorio [`Alberto-Zompantzi/nexus-ai-agent`](https://github.com/Alberto-Zompantzi/nexus-ai-agent) es público. El propietario proporcionó cinco URLs de ImageKit para FinShield AI, Tzompcomer, DivertiKids, Casa Zompantzi y Sunnyside Boutique. Las cinco respondieron HTTP 200 el 2026-11-28 con MIME `image/png` o `image/jpeg`. MediFlow y Automatización n8n conservan sus activos ImageKit ya registrados.

## Decisiones

1. Incluir FinShield AI en el catálogo con enlace únicamente al repositorio público confirmado. No publicar una URL de producción mientras no se confirme un destino aprobado para el portfolio.
2. Renderizar una captura real por proyecto en una carcasa de laptop implementada mediante CSS. La captura se carga directamente desde ImageKit y conserva texto alternativo localizado.
3. Registrar las capturas verificadas en `frontend/src/config/media.ts` y asociarlas a las fichas mediante `mediaId`; no añadir los binarios al repositorio.
4. Usar únicamente descripciones de FinShield respaldadas por el repositorio público y evitar afirmaciones sobre cumplimiento certificado, resultados o producción que no se hayan confirmado.
5. Esta ampliación específica de #22 no cambia los contratos v1.0 de arquitectura, API ni modelo de datos. El Brief, el PRD y el Roadmap congelados permanecen sin cambios; esta decisión y su alcance se registran aquí y en el ticket #22.

## Verificación

- Confirmar en el HTML exportado de `/` y `/en` que las siete fichas incluyen su captura y texto alternativo localizado.
- Confirmar que las URLs `src` de las imágenes usan HTTPS y el host `ik.imagekit.io`.
- Repetir HEAD para cada URL de imagen y revisar HTTP 200 y MIME de imagen antes de integrar.
- Confirmar que la ficha FinShield no publica una URL de producción ni la dirección IP referida por su README.

## Consecuencias

- El catálogo incluye siete proyectos: FinShield AI, Tzompcomer, DivertiKids, Casa Zompantzi, Sunnyside Boutique, MediFlow y Automatización n8n.
- La carcasa CSS es decorativa y no sustituye la captura real; si una imagen falla después de hidratar, la vista previa conserva su espacio y muestra el fallback textual localizado de `MediaAsset.visualFallback`. El HTML inicial conserva la imagen y su `alt`.
- Los originales y derivados visuales permanecen en ImageKit, no en Git.
