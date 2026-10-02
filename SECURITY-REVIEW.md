# Revisión de seguridad de reglas de Cloud Firestore

## Alcance

Esta revisión compara las reglas compartidas desde Firebase Console con los accesos a Firebase observados en el cliente Angular. Las reglas evaluadas se proporcionaron en la conversación y no están guardadas como archivo de reglas en el repositorio.

## Hallazgos

### 1. Acceso entre talleres por falta de aislamiento

- **Severidad:** Alta
- **Confianza:** 9/10
- **Regla afectada:** `match /talleres/{tallerId}/{documentos=**}`
- **Problema:** Cualquier usuario autenticado que tenga un documento en `usuarios/{email}` puede leer y escribir en cualquier taller. La regla no comprueba que `tallerId` coincida con el taller asignado al perfil ni limita las operaciones según el cargo.
- **Impacto:** Un usuario puede omitir las restricciones visuales de la aplicación y acceder directamente a documentos de otros talleres, o modificarlos.
- **Evidencia en el cliente:** Las operaciones se realizan en rutas que incluyen el taller, por ejemplo `talleres/{taller}/clientes/{carnet}` en [src/app/provider-data/implements/client.implements.ts](./src/app/provider-data/implements/client.implements.ts). El perfil incluye el taller del usuario, pero la regla comprueba únicamente que exista el documento de usuario.
- **Recomendación:** Vincular la autorización al taller solicitado comparándolo con el taller del perfil autenticado. Definir permisos de lectura y escritura según las funciones que cada cargo necesite.

### 2. Lectura de empleados y exposición de contraseñas

- **Severidad:** Alta
- **Confianza:** 9/10
- **Regla afectada:** `match /empleados/{empleado}`
- **Problema:** La regla permite leer documentos de empleados a cualquier usuario autenticado. El flujo de inicio de sesión de empleados obtiene esos datos desde el cliente y compara allí la contraseña; el modelo de empleado incluye un campo de contraseña.
- **Impacto:** Una cuenta autenticada puede leer los documentos y obtener contraseñas almacenadas, comprometiendo las cuentas de empleados.
- **Evidencia en el cliente:** [src/app/UI/services/login-empleado.service.ts](./src/app/UI/services/login-empleado.service.ts) consulta la colección y realiza la comprobación de credenciales en el cliente.
- **Recomendación:** No guardar contraseñas en texto plano ni validarlas desde código cliente. Mover la autenticación a Firebase Authentication o a un backend confiable. Denegar la lectura de credenciales a clientes ordinarios.

## Nota sobre la evaluación de reglas

La regla general `match /{document=**}` con `allow read, write: if false` no anula las autorizaciones de las reglas más específicas. Si una solicitud coincide con varios bloques `match`, basta con que una de sus expresiones `allow` resulte verdadera para autorizarla.

## Estado

Este documento registra los hallazgos y recomendaciones; no modifica ni publica reglas en Firebase Console. Después de corregirlas, conviene probar accesos permitidos y denegados con Firebase Emulator Suite o el simulador de reglas antes de desplegarlas.
