# 🔐 Credenciales de Prueba - Travesía

Este documento contiene todas las credenciales para probar la aplicación Travesía.

---

## 🚀 Acceso Rápido (Demo)

### 📋 Cuentas de Prueba más Utilizadas:

```
🔹 Pasajera: Ana Torres
   ana.torres@email.com / ana123
   ⚠️ Viaje con incidencia (bloqueo)

🔹 Pasajero: Jonathan Pérez  
   jonathan.perez@email.com / jonathan123
   ✅ Viaje normal (sin incidencias)

🔹 Familiar: Roberto Torres
   roberto.torres@email.com / roberto123
   👨‍👧 Monitoreando a Ana (con incidencia)

🔹 Admin: Panel de Control
   admin@molina.com / admin123
   ⚙️ Vista de administrador empresarial

🆕 Usuario Test (Cuenta Limpia)
   usuario@test.com / 123456
   ✨ Sin viajes, sin contactos - Ideal para pruebas desde cero
```

---

## 📱 Cuentas de Pasajeros

### 1. Ana Torres (Viaje CON Incidencia) ⚠️
- **Email**: `ana.torres@email.com`
- **Contraseña**: `ana123`
- **Rol**: Pasajera
- **Código de Viaje**: `ALERT456`
- **Situación**: Bus detenido por bloqueo de carretera en Km 178
- **Ruta**: Lima → Huaraz (Cruz del Sur)
- **Características**:
  - ⚠️ Alerta de bloqueo detectada por IA
  - 📰 Noticias de RPP integradas
  - 🕐 Retraso de ~2.5 horas
  - 3 familiares notificados automáticamente

### 2. Jonathan Pérez (Viaje Normal) ✅
- **Email**: `jonathan.perez@email.com`
- **Contraseña**: `jonathan123`
- **Rol**: Pasajero
- **Código de Viaje**: `DEMO123`
- **Situación**: Viaje normal con tráfico moderado
- **Ruta**: Lima → Huancayo (Molina)
- **Características**:
  - ✅ Sin incidencias
  - 📊 Predicción IA 94% confianza
  - 🚌 Progreso 65%
  - Ligero retraso por evento local

### 3. Carlos Mendoza (Viaje Nocturno) 🌙
- **Email**: `carlos.mendoza@email.com`
- **Contraseña**: `carlos123`
- **Rol**: Pasajero
- **Código de Viaje**: `TRIP789`
- **Situación**: Viaje nocturno en curso
- **Ruta**: Lima → Arequipa (Oltursa)
- **Características**:
  - 🌙 Viaje nocturno
  - ⚡ Velocidad óptima 75 km/h
  - 📈 Predicción IA 96% confianza

### 4. Usuario Test (Cuenta Limpia para Pruebas) 🆕
- **Email**: `usuario@test.com`
- **Contraseña**: `123456`
- **Rol**: Pasajero
- **Estado**: Sin viajes activos, sin contactos
- **Propósito**: Probar funcionalidades desde cero
- **Características**:
  - ✨ Cuenta completamente nueva
  - 📝 Sin contactos predefinidos
  - 🚌 Sin viajes abordados
  - 🔔 Sin viajes en seguimiento
  - **Ideal para**:
    - Agregar contactos manualmente
    - Probar "Abordar Viaje" por primera vez
    - Probar "Dar Seguimiento" a viajes
    - Verificar persistencia de datos

---

## 👨‍👩‍👧‍👦 Cuentas de Familiares

### 1. Roberto Torres (Padre de Ana)
- **Email**: `roberto.torres@email.com`
- **Contraseña**: `roberto123`
- **Rol**: Familiar
- **Monitoreando**: Ana Torres (ALERT456)
- **Vista**: Dashboard familiar con alertas de incidencia
- **Características**:
  - 🚨 Recibe alertas de bloqueo en tiempo real
  - 💬 Mensajes contextualizados de Travesía IA
  - 📞 Acceso directo a contacto del pasajero

### 2. María Pérez (Madre de Jonathan)
- **Email**: `maria.perez@email.com`
- **Contraseña**: `maria123`
- **Rol**: Familiar
- **Monitoreando**: Jonathan Pérez (DEMO123)
- **Vista**: Dashboard familiar con viaje normal
- **Características**:
  - ✅ Actualizaciones periódicas positivas
  - 🧠 Predicciones IA del ETA
  - 📍 Progreso en tiempo real

---

## ⚙️ Cuenta de Administrador

### Admin Travesía (Panel Empresarial)
- **Email**: `admin@travesia.com`
- **Contraseña**: `admin123`
- **Rol**: Administrador
- **Acceso**: Panel completo de administración
- **Características**:
  - 📊 Vista de todos los viajes activos
  - 🧠 Métricas de rendimiento de IA
  - 📈 Estadísticas empresariales
  - 💰 Indicadores de ROI

---

## 🚀 Rutas de Acceso Directo

### Sin Login (Demo Público)
- Landing Page: `/`
- Demo Normal: `/pasajero/DEMO123`
- Demo con Incidencias: `/pasajero/ALERT456`
- Vista Familiar Incidencia: `/familia/ALERT456`

### Con Login
- Página de Login: `/login`
- Después del login, redirige automáticamente según el rol

---

## 📋 Datos de los Viajes

### DEMO123 (Normal)
```
Pasajero: Jonathan Pérez
Ruta: Lima → Huancayo
Empresa: Molina
Bus: B-4521
Salida: 15:30
ETA Original: 21:30
ETA IA: 21:45 (+15 min por tráfico)
Progreso: 65%
Velocidad: 45 km/h
Estado: ✅ En ruta normal
```

### ALERT456 (Con Incidencia)
```
Pasajero: Ana Torres
Ruta: Lima → Huaraz
Empresa: Cruz del Sur
Bus: CS-7823
Salida: 14:00
ETA Original: 22:00
ETA IA: 00:30 (+2h 30min por bloqueo)
Progreso: 42%
Velocidad: 0 km/h (Detenido)
Estado: ⚠️ Alerta - Bloqueo de carretera
Ubicación: Km 178 - Carretera Central
```

### TRIP789 (Nocturno)
```
Pasajero: Carlos Mendoza
Ruta: Lima → Arequipa
Empresa: Oltursa
Bus: OL-3345
Salida: 22:00
ETA Original: 08:30
ETA IA: 08:20 (-10 min, mejor tiempo)
Progreso: 28%
Velocidad: 75 km/h
Estado: ✅ En ruta óptima
```

---

## 🎯 Casos de Uso para Testing

### Caso 1: Pasajero en Viaje Normal
1. Login con: `jonathan.perez@email.com` / `jonathan123`
2. Ver predicción IA funcionando
3. Verificar timeline de eventos
4. Revisar familia notificada

### Caso 2: Pasajero en Emergencia
1. Login con: `ana.torres@email.com` / `ana123`
2. Ver alerta de bloqueo de carretera
3. Leer detección automática de noticias (RPP)
4. Ver recalculación de ETA por IA
5. Confirmar notificaciones a familia

### Caso 3: Familiar Preocupado
1. Login con: `roberto.torres@email.com` / `roberto123`
2. Recibir mensajes contextualizados de IA
3. Ver explicación del bloqueo (no solo "detenido")
4. Acceder a botones de contacto rápido

### Caso 4: Admin Monitoreando Flota
1. Login con: `admin@travesia.com` / `admin123`
2. Ver dashboard con múltiples viajes
3. Revisar métricas de IA (precisión, anomalías)
4. Analizar ROI y beneficios empresariales

---

## 💡 Tips de Prueba

- **Compara** el dashboard de Ana (con incidencia) vs Jonathan (normal)
- **Observa** cómo la IA contextualiza los mensajes a la familia
- **Nota** la diferencia entre "bus detenido" (crudo) vs "bloqueo detectado en RPP" (IA)
- **Verifica** que el botón de emergencia es prominente en la vista del pasajero
- **Explora** las diferentes métricas en el panel de admin

---

## 🔒 Seguridad

**IMPORTANTE**: Estas credenciales son SOLO para demostración y testing.
- No usar en producción
- Los datos están en memoria (localStorage)
- Recargar la página mantiene la sesión
- Usar el botón "Cerrar sesión" para limpiar

---

## 📞 Soporte

Para más información sobre Travesía:
- Landing: http://localhost:3000
- Login: http://localhost:3000/login

**Travesía** - Transformando la incertidumbre en tranquilidad 🛡️✨
