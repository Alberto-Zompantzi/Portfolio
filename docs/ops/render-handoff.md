# Handoff de Render · backend canónico

Esta guía completa la configuración manual de Render para la issue [#57](https://github.com/Alberto-Zompantzi/Portfolio/issues/57). El propietario del servicio realiza el cambio desde el panel. No se migran la base de datos ni los datos existentes.

## Fuente y despliegue

En el servicio web existente:

| Ajuste | Valor |
| --- | --- |
| Repositorio | `Alberto-Zompantzi/Portfolio` |
| Rama | `main` |
| Directorio raíz | `backend` |
| Runtime Docker | Usar `backend/Dockerfile` |
| Host público | Conservar `portfolio-backend-bjsa.onrender.com` |

El Dockerfile del backend compila el proyecto con Gradle y ejecuta `build/libs/portfolio-0.0.1-SNAPSHOT.jar`. Si se usa el runtime Java nativo en lugar de Docker, los comandos equivalentes son `./gradlew bootJar` y `java -jar build/libs/portfolio-0.0.1-SNAPSHOT.jar` desde `backend/`.

Conserva las variables actuales de conexión y persistencia de Render. Configura `FRONTEND_ORIGIN` con el origen de Pages confirmado:

```text
https://albertozompantzi-portfolio.pages.dev
```

No publiques valores de base de datos ni los reemplaces por los ejemplos de `backend/.env.example`.

## Comprobaciones después del deploy

Ejecuta desde PowerShell, sustituyendo el host solo si el servicio existente usa una URL distinta:

```powershell
$api = 'https://portfolio-backend-bjsa.onrender.com'
$health = Invoke-WebRequest -UseBasicParsing "$api/api/v1/contactos/health"
$health.StatusCode

$allowedHeaders = @{
  Origin = 'https://albertozompantzi-portfolio.pages.dev'
  'Access-Control-Request-Method' = 'POST'
  'Access-Control-Request-Headers' = 'content-type'
}
$allowed = Invoke-WebRequest -UseBasicParsing -Method Options `
  -Uri "$api/api/v1/contactos" -Headers $allowedHeaders
$allowed.StatusCode
$allowed.Headers['Access-Control-Allow-Origin']

$blockedHeaders = $allowedHeaders.Clone()
$blockedHeaders.Origin = 'https://example.org'
try {
  $blocked = Invoke-WebRequest -UseBasicParsing -Method Options `
    -Uri "$api/api/v1/contactos" -Headers $blockedHeaders
  $blocked.Headers['Access-Control-Allow-Origin']
} catch {
  $_.Exception.Response.StatusCode.value__
  $_.Exception.Response.Headers['Access-Control-Allow-Origin']
}
```

Resultados requeridos: health `200`; el preflight autorizado devuelve el origen de Pages exactamente; el origen `https://example.org` no recibe `Access-Control-Allow-Origin`. Esta comprobación no envía ni persiste contactos.

## Registro de evidencia

| Criterio de la issue #57 | Estado |
| --- | --- |
| Servicio conectado a `Portfolio/backend` y conservando el host existente | Verificado en Render: repositorio `Alberto-Zompantzi/Portfolio`, raíz `backend/`, Dockerfile existente, URL `portfolio-backend-bjsa.onrender.com` |
| Health `200` tras el deploy | Verificado; `/api/v1/contactos/health` responde `200` |
| Preflight permitido para Pages | Verificado; `OPTIONS` responde `200` y permite exactamente `https://albertozompantzi-portfolio.pages.dev` |
| Origen no listado rechazado | Verificado; `https://example.org` recibe `403` y no recibe `Access-Control-Allow-Origin` |
| `NEXT_PUBLIC_API_BASE_URL` configurada después de validar CORS | Aprobado para el build de Pages con el host existente; se configura durante el despliegue del frontend |

La URL pública es temporal hasta una futura migración de cuenta. El cambio de cuenta requiere actualizar el host conservado en Render y `NEXT_PUBLIC_API_BASE_URL` en el build de Pages, repetir los preflights y volver a desplegar el frontend.
