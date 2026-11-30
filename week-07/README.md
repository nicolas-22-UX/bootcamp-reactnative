# Semana 7 — Persistencia local

App de proyectos de una empresa de software, basada en la semana 6. Las preferencias de orden, vista compacta y cantidad visible se guardan de forma reactiva en MMKV. La lista recibida de la API se guarda en AsyncStorage y se muestra con un aviso si falla la red. Un código de acceso se guarda, consulta y elimina con SecureStore; no se muestra en pantalla.

## Ejecución

Requiere Node 22.13 o superior, Android SDK y JDK 17. MMKV utiliza Nitro Modules y **requiere un desarrollo nativo**, no funciona en Expo Go.

```bash
pnpm install
pnpm exec tsc --noEmit
pnpm expo run:android
```

La API predeterminada es la de la semana 6; puede cambiarse con `EXPO_PUBLIC_API_URL`. Crear proyectos requiere conexión; la copia local es solo de lectura cuando no hay red. Comprueba la conexión antes de registrar datos.

## Demostración

1. Crear un proyecto y cambiar el orden y el modo compacto en Preferencias; comprobar el cambio en Home y tras reiniciar.
2. Cargar la lista con conexión, desactivar la red y reabrir la app; verificar el aviso y los datos guardados.
3. Guardar y borrar un código en Preferencias; comprobar que solo se muestra su estado.

No se incluyen capturas ni se afirma una demostración que no se haya realizado. Fuente: [proyecto y rúbrica oficiales](https://github.com/ergrato-dev/bc-reactnative/tree/main/bootcamp/week-07-persistencia_local).
