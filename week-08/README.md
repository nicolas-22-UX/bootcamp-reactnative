# Semana 8 — Autenticación

Aplicación de una empresa de desarrollo de software. El login usa el servicio de prueba DummyJSON; la lista de proyectos es ilustrativa y no representa datos del usuario. El formulario usa React Hook Form y Zod. Zustand controla la navegación; tokens y perfil persistido se almacenan exclusivamente en SecureStore. Al iniciar, `/auth/me` valida la sesión; un 401 puede renovar los tokens sin bucles. El cierre de sesión elimina los tokens locales.

## Ejecutar

Requiere Node 22.13 o superior. Para una compilación Android local también se necesitan JDK 17 y Android SDK.

```bash
pnpm install
pnpm exec tsc --noEmit
pnpm expo run:android
```

El profesor documenta las credenciales de prueba `emilys` / `emilyspass` para DummyJSON. No uses credenciales reales. Para comprobar los errores, usa una contraseña inválida. Verifica sesión en Perfil, cierra la aplicación, ábrela y finalmente cierra sesión.

## Práctica OAuth

La pantalla OAuth es una práctica independiente, no inicia la sesión DummyJSON. Crea una GitHub App y configura exactamente la URI mostrada en pantalla como callback; introduce su client ID público. Necesita build nativo. La app usa AuthSession con PKCE, detecta éxito, cancelación y error, y no muestra ni guarda códigos o verificadores. No intercambia el código por tokens: eso requiere un backend propio y la configuración del proveedor. No incluyas el client secret en la app.

DummyJSON no ofrece un endpoint real de registro; por ello no se finge registrar usuarios. El registro es un extra en el proyecto del profesor. Las prácticas, la ejecución en dispositivo y la demo en vivo deben verificarse por separado; no se incluyen capturas inventadas.

[Requisitos y rúbrica del profesor](https://github.com/ergrato-dev/bc-reactnative/tree/main/bootcamp/week-08-autenticacion)
