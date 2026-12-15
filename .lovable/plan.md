# Alta de hola@andaleweb.com con empresa propia

## Qué se va a hacer

1. Crear la empresa nueva «Andaleweb» con su propia organización, separada de todas las demás. La cuenta solo verá los datos de esa empresa.
2. Ponerle el plan más alto que maneja la app (Enterprise: usuarios ilimitados, 250 créditos de WhatsApp, 10,000 créditos de IA, IA premium), sin fecha de fin de prueba.
3. Encender las funciones opcionales de la empresa: recurrencias, gastos, tipos de oportunidad, campañas de WhatsApp y seguimiento avanzado.
4. Dejar la empresa lista para usarse: un embudo inicial con sus etapas y los catálogos base, igual que una empresa que termina el registro normal.
5. Crear una invitación para hola@andaleweb.com con el rol de Propietario, vigente 7 días.
6. Enviar el correo de invitación de Walix a esa dirección. Si el envío no sale, te entrego aquí el enlace de invitación para que lo compartas.
7. Cuando la persona acepte, agregarla como dueña de la organización para que pueda administrar plan y facturación.

## Sobre la contraseña

No se genera ni se comparte ninguna contraseña. La persona abre el enlace de la invitación, escribe su nombre y define su propia contraseña (mínimo 8 caracteres). Así nadie más la conoce y no viaja por correo ni por chat.

## Qué no cambia

- Ninguna empresa existente se modifica.
- La cuenta no tendrá permisos de plataforma ni verá datos de otros clientes.
- No se genera factura ni cobro: la empresa queda con mensualidad en cero hasta que definas el precio.

## Pendientes que dependen de ti

- Nombre de la empresa: uso «Andaleweb»; dime si debe llamarse distinto.
- El paso 7 se hace después de que la persona acepte la invitación; avísame cuando lo haga.

## Detalles técnicos

- Estado confirmado hoy: no existe perfil, invitación, organización ni empresa para ese correo o nombre.
- Altas de datos (sin cambios de esquema):
  - `organizations`: nombre «Andaleweb», plan `org_enterprise`, `created_by` = cuenta de Antonio (propietario de plataforma).
  - `tenants`: plan `enterprise`, `organization_id` de la nueva organización, `trial_ends_at` nulo, `feature_recurrences`, `feature_expenses`, `feature_deal_types`, `feature_wa_campaigns` y `feature_advanced_tracking` en verdadero; el resto con valores por defecto (es-MX, MXN, America/Mexico_City).
  - `invitations`: correo en minúsculas, rol `tenant_owner`, `invited_by` = cuenta de Antonio.
- Primer paso de la ejecución: revisar qué siembran los disparadores al crear la empresa (catálogos, tipos, motivos) y qué hace `onboarding-seed`, porque `invitation-signup` marca al usuario como ya incorporado y se salta el asistente inicial; lo que falte (embudo y etapas) se siembra con `seed_pipeline_template` y `seed_default_activity_outcomes`.
- Aceptación: flujo existente `/invitacion?token=…` → `invitation-signup`, que crea la cuenta, el perfil y el rol en la empresa.
- Correo: plantilla existente `team-invite`. `send-team-invite` exige sesión de un usuario que pueda leer la invitación; si no se puede invocar desde aquí, se entrega el enlace.
- Paso 7: alta en `organization_members` con rol de dueño, porque `invitation-signup` no crea esa membresía.
- Verificación: consultar que la invitación quede pendiente, que la empresa tenga embudo y etapas, y tras la aceptación, que el perfil tenga la empresa activa correcta y un solo rol.
