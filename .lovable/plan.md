# Corregir el ciclo después de cambiar la contraseña

## Qué pasa hoy
El registro de acceso de jattonio@gmail.com (21:17) muestra la secuencia completa: abrió el enlace, la contraseña se guardó bien y se cerró la sesión. Al llevarlo a «Iniciar sesión», la app lo regresa a la pantalla de recuperación con el enlace viejo y muestra «Este enlace ya venció o fue usado». Por eso parece un ciclo. La contraseña nueva sí quedó guardada.

Causa: la app guarda el contenido del enlace al abrir la página y lo sigue leyendo durante toda la visita. Cada cambio de pantalla vuelve a ver un «enlace de recuperación» y manda otra vez a la pantalla de recuperación.

## Cambios
1. El enlace de recuperación se usa una sola vez: después del primer envío a la pantalla de recuperación se marca como usado y ya no provoca más redirecciones.
2. Al guardar la contraseña también se olvida el enlace, para que el paso a «Iniciar sesión» funcione.
3. Prueba pequeña de la regla: después de usarlo, el enlace ya no cuenta como recuperación.
4. Comprobación en el navegador: pantalla de recuperación → guardar → llega a «Iniciar sesión» y se queda ahí.

## Detalles técnicos
- `src/lib/auth/recoveryHash.ts`: `initialHash` mutable + `consumeRecoveryHash()`; `readRecoveryHash`/`getInitialHash` devuelven vacío una vez consumido.
- `src/App.tsx` (`RecoveryHashRedirect`): llamar `consumeRecoveryHash()` justo después de navegar a `/reset-password`.
- `src/pages/ResetPassword.tsx`: leer el hash con `useMemo` antes de consumir (ya ocurre al montar) y llamar `consumeRecoveryHash()` tras `updateUser` exitoso, antes de `navigate("/login")`.
- Test: `src/lib/auth/recoveryHash.test.ts`.
