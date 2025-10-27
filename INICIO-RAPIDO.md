# 🚀 Inicio Rápido - Travesía

## 1️⃣ Instalar y Ejecutar

```bash
npm install
npm run dev
```

**Abrir**: http://localhost:5173

---

## 2️⃣ Credenciales de Prueba

### 🆕 Usuario Test (Recomendado para Demos)

```
📧 Email:    usuario@test.com
🔑 Password: 123456
```

**¿Por qué usar esta cuenta?**
- ✅ Completamente limpia (sin viajes, sin contactos)
- ✅ Puedes probar todo desde cero
- ✅ Ideal para demostrar funcionalidades

---

### Otras Cuentas Disponibles

```
👤 Ana Torres (Viaje con incidencia)
   ana.torres@email.com / ana123

👤 Jonathan Pérez (Viaje normal)
   jonathan.perez@email.com / jonathan123

👨‍👧 Roberto Torres (Familiar monitoreando)
   roberto.torres@email.com / roberto123

⚙️ Admin Panel
   admin@molina.com / admin123
```

---

## 3️⃣ Flujo de Prueba con Usuario Test

1. **Login** con `usuario@test.com` / `123456`

2. **Agregar un contacto**:
   - Ir a "Mis Contactos"
   - Clic en "Agregar Contacto"
   - Llenar datos (ej: Nombre: "María", Teléfono: "+51 999 888 777", Relación: "Hermana")

3. **Abordar un viaje**:
   - Ir a "Buscar Viajes"
   - Buscar código: `ALERT456`
   - Clic en "Abordar Viaje"
   - ✅ Ahora eres pasajero a bordo

4. **Gestionar contactos del viaje**:
   - Entrar al viaje ALERT456
   - Clic en "Gestionar Contactos"
   - Marcar el contacto que agregaste
   - ✅ El contacto recibirá notificaciones

5. **Dar seguimiento a otro viaje**:
   - Ir a "Buscar Viajes"
   - Buscar código: `DEMO123`
   - Clic en "Ver Detalles"
   - Clic en "Dar Seguimiento"
   - ✅ Ahora sigues el viaje (sin gestionarlo)

6. **Verificar persistencia**:
   - Cerrar navegador
   - Volver a abrir
   - Login nuevamente
   - ✅ Todo persiste (contactos, viajes)

---

## 4️⃣ Diferencias Clave

### "Abordar Viaje" vs "Dar Seguimiento"

| Característica | Abordar Viaje | Dar Seguimiento |
|----------------|---------------|-----------------|
| Badge | 🟢 "A Bordo" | 🔵 "Siguiendo" |
| Gestionar Contactos | ✅ SÍ | ❌ NO |
| Recibir Notificaciones | ✅ SÍ (si agrega contacto) | ❌ Solo observa |
| Aparece en | "Viaje Actual" | "Viajes que Sigo" |
| Botón para salir | "Desabordar" (naranja) | "Dejar de Seguir" (rojo) |

### Opciones de Salida

- **Desabordar** (para pasajeros a bordo):
  - Pierdes acceso a gestión de contactos
  - El viaje desaparece de "Viaje Actual"
  - Puedes volver a abordar después si quieres

- **Dejar de Seguir** (para seguidores):
  - El viaje desaparece de "Viajes que Sigo"
  - Puedes volver a seguir después si quieres

---

## 5️⃣ Archivos de Documentación

- 📖 `CREDENCIALES-PRUEBA.md` - Todas las cuentas disponibles
- 🧪 `GUIA-PRUEBAS-FUNCIONALES.md` - 9 casos de prueba detallados
- 📝 `RESUMEN-CAMBIOS.md` - Historial de cambios
- 🎯 `GUIA-DEMOS.md` - Guía para presentaciones

---

## 🆘 Problemas Comunes

### Node.js no instalado
```bash
# Descargar de: https://nodejs.org/
# Instalar versión LTS
# Verificar: node --version
```

### Puerto 5173 ocupado
```bash
# El servidor usará otro puerto automáticamente
# Revisar el terminal para ver el puerto correcto
```

### Cambios no se guardan
- ✅ Verifica que estés usando `usuario@test.com` (cuenta nueva)
- ✅ Los datos se guardan en localStorage del navegador
- ✅ No uses modo incógnito (borra datos al cerrar)

---

**¡Listo para probar Travesía!** 🛡️✨
