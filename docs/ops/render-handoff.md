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
| Servicio conectado a `Portfolio/backend` sin cambiar host ni persistencia | Pendiente de configuración del propietario en Render |
| Health `200` tras el deploy | Pendiente de verificación del propietario |
| Preflight permitido para Pages | Pendiente de verificación del propietario |
| Origen no listado rechazado | Pendiente de verificación del propietario |
| `NEXT_PUBLIC_API_BASE_URL` configurada después de validar CORS | Pendiente; usar el host existente solo después de las comprobaciones anteriores |

La URL pública es temporal hasta una futura migración de cuenta. El cambio de cuenta requiere actualizar el host conservado en Render y `NEXT_PUBLIC_API_BASE_URL` en el build de Pages, repetir los preflights y volver a desplegar el frontend.
