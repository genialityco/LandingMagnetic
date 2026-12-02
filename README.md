# Landing Magnetic · Bingos Especiales

Landing editable de Magnetic by Geniality con Next.js, Puck, Firebase Authentication, Firestore y Storage.

## Desarrollo local

1. Copia `.env.example` a `.env.local` y configura `NEXT_PUBLIC_USE_EMULATORS=true`.
2. Con Firebase CLI y Java disponibles, ejecuta `npm run emulators:fresh`. Usa `npm run emulators` si quieres conservar datos locales entre sesiones.
3. En otra terminal, ejecuta `npm run emulators:users` y `npm run dev`.
4. Abre `http://localhost:3000/admin` e ingresa como `admin@demo.local` con contraseña `admin123`.
5. Selecciona **Datos de demostración** y confirma con **Inicializar**. La semilla sube las imágenes de `public/seed/` a Storage, publica **Bingos Especiales** en `/bingos-especiales` y configura `/` como alias de esa página cuando inicializa los ajustes del sitio. Una segunda ejecución reutiliza los recursos existentes.

El texto y las capturas originales están en `docs/reference/`. Puedes editar la página y publicar los cambios desde el panel. El tema, la navegación, el pie de página y la portada se administran desde **Ajustes globales**.

## Firebase en producción

Crea un proyecto Firebase, habilita el acceso por correo y contraseña, configura Firestore, Storage y las variables de la aplicación web indicadas en `.env.example`. Usa `NEXT_PUBLIC_USE_EMULATORS=false` y una identidad de servidor para Firebase Admin SDK mediante Application Default Credentials o `FIREBASE_SERVICE_ACCOUNT_JSON`.

- Despliega las reglas e índices con `firebase deploy --only firestore,storage --project ID_DEL_PROYECTO`.
- Crea el primer usuario en Firebase Authentication y asígnale el rol `admin` con `npm run set-role -- correo@dominio.com admin`. El script requiere `FIREBASE_PROJECT_ID` y una credencial de servidor.
- Inicializa Bingos Especiales desde el panel del entorno de destino o usa `scripts/migrate-emulator-to-prod.ts` con `FIREBASE_PROJECT_ID` y `FIREBASE_STORAGE_BUCKET`.

## Verificación

- `npm run typecheck`, `npm run lint` y `npm run test` comprueban tipos, ESLint y pruebas unitarias.
- `npm run build` compila la aplicación con la configuración Firebase del entorno elegido.
- `npm run test:firebase` ejecuta reglas e integración con emuladores.
- `npm run test:e2e` prueba la aplicación compilada. Arranca los emuladores locales y ejecuta `npm run emulators:users` antes de empezar.
