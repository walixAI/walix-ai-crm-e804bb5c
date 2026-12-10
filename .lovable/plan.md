# Módulo «Agenda» genérico (cualquier sector)

Sirve para clínicas, consultores, vendedores, estéticas, despachos, etc. Se habla de **responsable** (quien atiende) y **cliente** (quien agenda); cada empresa puede renombrarlos (p. ej. «Médico/Paciente», «Estilista/Cliente») y definir sus **tipos de servicio** con duración propia.

## Qué se construye
1. **Módulo apagado por defecto.** Nuevo módulo «Agenda». Ninguna empresa actual lo tendrá. Solo lo enciende el administrador de plataforma (o se activa al contratarlo).
2. **Apartado «Agenda» en el menú** (visible solo con el módulo activo):
   - Vista día / semana / mes de citas, con estados: confirmada, reprogramada, cancelada, asistió, no asistió.
   - Crear, mover, cancelar citas.
   - Configuración por responsable: días y horarios de atención, duración de la cita, descansos, días bloqueados (vacaciones), anticipación mínima y máxima para agendar.
   - Cada responsable ve sus citas; supervisores/administradores ven todas.
3. **Desde el contacto:** botón «Agendar cita» que abre el mismo calendario con el contacto ya elegido. La cita aparece en el historial del contacto de actividades.
4. **Widget para cualquier sitio web:** una línea de código que muestra el botón «Agendar cita»; al dar clic abre el calendario con horarios libres. El cliente deja nombre, teléfono y correo. Crea o vincula el contacto de forma segura (sin exponer datos de otros clientes) y la oportunidad en el embudo.
5. **Avisos:**
   - Cliente: correo + WhatsApp al agendar, modificar o cancelar.
   - Responsable: correo + WhatsApp en cada cita nueva, modificada o cancelada.
   - Recordatorios al cliente: un día antes y el mismo día a primera hora (7:00 hora de la empresa).
   - Enlace en el aviso para que el cliente cancele o reprograme.

## Ajustes y decisiones que necesito confirmar
- **WhatsApp fuera de 24 h:** confirmaciones y recordatorios requieren plantillas aprobadas por Meta en cada empresa (hasta 48 h de aprobación). Sin plantilla aprobada solo saldrá el correo.
- **Correo:** se enviará desde el dominio de envío de Walix ya configurado; es correo de servicio (permitido).
- **Varios responsables por empresa**; el widget permite elegir servicio y responsable (o «cualquiera disponible»).
- **¿Cobro o anticipo en línea?** No incluido.
- **Datos sensibles:** solo un motivo/nota corta; no expediente médico ni datos de salud (obligaciones legales aparte).

## Riesgos en lo que ya existe
1. **Hoy una empresa puede activarse módulos sola.** Las reglas permiten que su propietario o administrador inserte un módulo «activo» sin contratarlo. Para la Agenda (y los demás módulos de pago) se debe cerrar: solo plataforma activa; la empresa solo «solicita».
2. **Esas mismas reglas revisan el rol sin ligarlo a la empresa activa.** Un administrador de otra empresa con acceso a varias podría gestionar módulos de la equivocada. Corregir al revisar rol por empresa.
3. **Límites de WhatsApp:** los recordatorios cuentan contra la protección del número (consentimiento, pausa, topes). Deben pasar por el mismo guardián que ya usan campañas; si el cliente no dio consentimiento, solo correo.
4. **Automatizaciones de etapas:** las reglas que mueven oportunidades por texto («Agendado/Entrevista/Reunión») podrían dispararse con la cita; se usará esa etapa a propósito y sin duplicar.
5. **Formulario público abierto:** el widget es una entrada sin sesión: validar datos, evitar dobles reservas del mismo horario (bloqueo en base de datos) y no revelar quién ocupa un horario.
6. **Zona horaria:** empresas en distintos estados; todo se guarda en UTC y se muestra en la zona de la empresa.
7. **Costo:** recordatorios corren con un proceso programado cada 15 min; consumo bajo pero es gasto continuo.

## Detalles técnicos
- Etiquetas por empresa en configuración del módulo (`resource_label`, `client_label`).
- Tablas: `booking_resources` (responsable ↔ usuario), `booking_services` (nombre, duración, precio opcional), `availability_rules`, `availability_exceptions`, `appointments` (tenant_id, resource_id, service_id, contact_id, deal_id, starts_at, ends_at, status, source, cancel_token), `appointment_notifications` (dedup de avisos/recordatorios). RLS por `get_user_tenant` + `is_rep_only`; exclusión de traslape con `EXCLUDE USING gist` por responsable.
- Gate del módulo: función `has_module(tenant, 'agenda')` usada en RLS, funciones y menú.
- Funciones: `booking-public` (slots + reservar/cancelar, tenant por clave pública tipo `lead_intake_keys`), `appointments-api` (gestión interna y avisos), `appointment-reminders` (programada, auth de cron gestionado).
- Widget: script `embed.js` + iframe a `/book/:key`.
- Plantillas de correo: confirmación, cambio, cancelación, recordatorio, aviso al responsable.
- Política `tenant_modules`: INSERT/UPDATE solo `is_platform`; solicitud vía `request-package`.
- Pruebas: cálculo de horarios libres, no traslape, horas de recordatorio, gate del módulo.

## Orden
1. Cerrar riesgo de módulos. 2. Tablas y gate. 3. Agenda interna + configuración. 4. Contacto. 5. Widget. 6. Avisos y recordatorios. 7. Plantillas WhatsApp.
