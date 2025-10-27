# 🧪 Guía de Pruebas Funcionales - Travesía

## 📋 Preparación

### Instalar Node.js (si no está instalado)
1. Descargar de https://nodejs.org/
2. Instalar versión LTS
3. Verificar: `node --version` y `npm --version`

### Iniciar el servidor
```powershell
cd d:\Ps\Ps
npm install  # Solo la primera vez
npm run dev
```

El servidor debería iniciar en: **http://localhost:5173**

---

## 🔐 Usuarios de Prueba

| Usuario | Email | Password | Estado Inicial |
|---------|-------|----------|----------------|
| **Ana Torres** | ana.torres@email.com | ana123 | **A bordo** de ALERT456 |
| **Jonathan Pérez** | jonathan.perez@email.com | jonathan123 | **A bordo** de DEMO123 |
| **Carlos Mendoza** | carlos.mendoza@email.com | carlos123 | Sin viajes activos |
| **Usuario Test** 🆕 | usuario@test.com | 123456 | **Cuenta limpia** (sin contactos, sin viajes) |

---

## ✅ Casos de Prueba

### 🧪 Prueba 1: Ana ya está a bordo - Detección Automática

**Objetivo**: Verificar que Ana ve automáticamente la vista de pasajero (con contactos) aunque entre por "Ver Detalles"

**Pasos**:
1. Iniciar sesión con `ana.torres@email.com` / `ana123`
2. Hacer clic en **"Buscar Viajes"** (arriba a la derecha)
3. Buscar el viaje `ALERT456`
4. Hacer clic en **"Ver Detalles del Viaje"** (botón azul grande)

**Resultado Esperado**:
- ✅ Badge verde **"A Bordo"** aparece en el header
- ✅ Sección **"Contactos para Notificar"** es VISIBLE
- ✅ Ana puede agregar/quitar contactos haciendo clic en los checkboxes
- ✅ Cambios se guardan en localStorage (persistentes al recargar)
- ✅ NO aparece botón "Dar Seguimiento"

---

### 🧪 Prueba 2: Abordar un Viaje Nuevo

**Objetivo**: Jonathan aborda un viaje que no tiene asignado

**Pasos**:
1. Iniciar sesión con `jonathan.perez@email.com` / `jonathan123`
2. Ir a **"Buscar Viajes"**
3. Buscar el viaje `ALERT456` (viaje de Ana)
4. Hacer clic en **"Abordar Viaje"** (botón verde con icono UserPlus)
5. Automáticamente redirige a la vista del viaje

**Resultado Esperado**:
- ✅ Badge verde **"A Bordo"**
- ✅ Jonathan puede gestionar sus contactos
- ✅ El viaje ahora tiene 2 pasajeros a bordo (Ana + Jonathan)
- ✅ Volver a "Mis Viajes" → pestaña "Viaje Actual" muestra ALERT456
- ✅ Datos persisten al recargar el navegador

---

### 🧪 Prueba 3: Dar Seguimiento a un Viaje (sin abordar)

**Objetivo**: Carlos solo quiere observar un viaje sin ser pasajero

**Pasos**:
1. Iniciar sesión con `carlos.mendoza@email.com` / `carlos123`
2. Ir a **"Buscar Viajes"**
3. Buscar el viaje `DEMO123`
4. Hacer clic en **"Ver Detalles"** (botón azul con icono Eye)
5. En la vista del viaje, hacer clic en **"Dar Seguimiento"** (botón azul con campana 🔔)

**Resultado Esperado**:
- ✅ Badge azul **"Siguiendo"** aparece
- ✅ Botón "Dar Seguimiento" DESAPARECE (ya está siguiendo)
- ✅ Sección de contactos NO es visible (solo observa)
- ✅ Volver a "Mis Viajes" → pestaña **"Viajes que Sigo"** muestra DEMO123
- ✅ Datos persisten al recargar

---

### 🧪 Prueba 4: Gestión de Contactos Funcional

**Objetivo**: Verificar que los contactos se guardan correctamente

**Pasos**:
1. Iniciar sesión con Ana (`ana.torres@email.com` / `ana123`)
2. Ir al viaje ALERT456 (debería estar en "Viaje Actual")
3. Hacer clic en **"Gestionar Contactos"**
4. **Agregar** un contacto marcando el checkbox
5. Cerrar el modal
6. Hacer clic nuevamente en "Gestionar Contactos"

**Resultado Esperado**:
- ✅ El contacto agregado tiene el checkbox marcado (✓)
- ✅ **NO** se recarga toda la página (cambio instantáneo)
- ✅ Cerrar sesión y volver a entrar → contactos persisten
- ✅ Recargar navegador (F5) → contactos persisten

---

### 🧪 Prueba 5: Agregar Nuevo Contacto

**Objetivo**: Verificar que se pueden agregar contactos personalizados

**Pasos**:
1. Iniciar sesión con **Usuario Test** (`usuario@test.com` / `123456`)
2. Ir a "Mis Viajes"
3. Scroll hasta **"Mis Contactos"**
4. Hacer clic en **"Agregar Contacto"**
5. Llenar el formulario:
   - Nombre: `Pedro Pérez`
   - Teléfono: `+51 999 888 777`
   - Relación: `Primo`
   - Email: `pedro@email.com` (opcional)
6. Hacer clic en "Agregar"

**Resultado Esperado**:
- ✅ Nuevo contacto aparece en la lista
- ✅ **NO** se recarga toda la página
- ✅ El contacto persiste al recargar
- ✅ El contacto está disponible para ser notificado en viajes

---

### 🧪 Prueba 6: Eliminar Contacto

**Objetivo**: Verificar que se pueden eliminar contactos

**Pasos**:
1. En la lista de contactos (sección "Mis Contactos")
2. Hacer clic en el icono de **papelera roja** (🗑️) junto a un contacto
3. Confirmar eliminación en el alert

**Resultado Esperado**:
- ✅ Contacto desaparece de la lista
- ✅ **NO** se recarga toda la página
- ✅ El contacto ya NO aparece en el modal de "Gestionar Contactos"
- ✅ Cambio persiste al recargar

---

### 🧪 Prueba 7: Filtros Avanzados de Búsqueda

**Objetivo**: Verificar que los filtros funcionan correctamente

**Pasos**:
1. Iniciar sesión con cualquier usuario
2. Ir a "Buscar Viajes"
3. Hacer clic en **"▶ Filtros Avanzados"**
4. Probar diferentes combinaciones:
   - **Filtro por Ruta**: Seleccionar "Lima → Huaraz"
   - **Filtro por Empresa**: Seleccionar "Cruz del Sur"
   - **Filtro por Fecha**: Seleccionar fecha de hoy

**Resultado Esperado**:
- ✅ Solo se muestran viajes que coincidan con TODOS los filtros
- ✅ Botón "Limpiar Filtros" elimina todas las selecciones
- ✅ Filtros se pueden combinar libremente

---

### 🧪 Prueba 8: Persistencia entre Sesiones

**Objetivo**: Verificar que TODO se guarda en localStorage

**Pasos**:
1. Realizar las pruebas 2, 3, 4, 5
2. **Cerrar el navegador completamente**
3. Abrir nuevamente y entrar a http://localhost:5173
4. Iniciar sesión con cada usuario

**Resultado Esperado**:
- ✅ Ana sigue a bordo de ALERT456
- ✅ Jonathan está a bordo de ALERT456 (si lo abordó)
- ✅ Carlos está siguiendo DEMO123 (si lo siguió)
- ✅ Contactos agregados siguen existiendo
- ✅ Contactos notificados siguen marcados

---

### 🧪 Prueba 9: Flujo Completo desde Cero (Usuario Nuevo) 🆕

**Objetivo**: Probar todo el ciclo de vida desde una cuenta completamente nueva

**Usuario**: Usuario Test (`usuario@test.com` / `123456`)

**Pasos**:
1. **Login** con cuenta test
2. **Verificar estado inicial**:
   - No hay viajes en "Viaje Actual"
   - No hay viajes en "Viajes Pasados"
   - No hay viajes en "Viajes que Sigo"
   - Lista de contactos está vacía

3. **Agregar primer contacto**:
   - Ir a sección "Mis Contactos"
   - Agregar contacto:
     - Nombre: `Laura García`
     - Teléfono: `+51 988 777 666`
     - Relación: `Hermana`
     - Email: `laura@email.com`

4. **Buscar y abordar un viaje**:
   - Ir a "Buscar Viajes"
   - Buscar código: `ALERT456`
   - Hacer clic en **"Abordar Viaje"**
   - Verificar badge verde "A Bordo"

5. **Gestionar contactos del viaje**:
   - Hacer clic en "Gestionar Contactos"
   - Marcar a "Laura García" para recibir notificaciones
   - Cerrar modal
   - Verificar que el contacto quedó marcado

6. **Agregar segundo contacto**:
   - Volver a "Mis Viajes"
   - Agregar contacto:
     - Nombre: `Roberto Test`
     - Teléfono: `+51 955 444 333`
     - Relación: `Padre`

7. **Seguir otro viaje**:
   - Ir a "Buscar Viajes"
   - Buscar código: `DEMO123`
   - Hacer clic en **"Ver Detalles"**
   - Hacer clic en **"Dar Seguimiento"**
   - Verificar badge azul "Siguiendo"

8. **Verificar pestañas**:
   - "Viaje Actual" → debe mostrar ALERT456
   - "Viajes que Sigo" → debe mostrar DEMO123

9. **Probar persistencia**:
   - Cerrar sesión
   - Cerrar navegador completamente
   - Abrir navegador y entrar a la app
   - Login con `usuario@test.com`
   - Verificar que TODO persiste:
     - 2 contactos en la lista
     - ALERT456 a bordo con Laura notificada
     - DEMO123 en seguimiento

**Resultado Esperado**:
- ✅ Cuenta nueva funciona perfectamente
- ✅ Se pueden agregar contactos antes de tener viajes
- ✅ Se puede abordar cualquier viaje disponible
- ✅ Se pueden gestionar contactos solo en viajes abordados
- ✅ Se puede seguir viajes sin gestionarlos
- ✅ Todo persiste correctamente en localStorage
- ✅ La diferencia entre "Abordar" y "Seguir" es clara

---

### 🧪 Prueba 10: Dejar de Seguir un Viaje 🆕

**Objetivo**: Verificar que un usuario puede dejar de seguir un viaje

**Pasos**:
1. Iniciar sesión con Usuario Test (que ya está siguiendo DEMO123 de la prueba anterior)
2. Ir a pestaña **"Viajes que Sigo"**
3. Hacer clic en el viaje DEMO123
4. En el header, hacer clic en **"Dejar de Seguir"** (botón rojo con UserMinus)
5. Confirmar en el alert

**Resultado Esperado**:
- ✅ Redirige a "Mis Viajes"
- ✅ DEMO123 ya NO aparece en "Viajes que Sigo"
- ✅ El cambio persiste al recargar
- ✅ Si vuelves a entrar al viaje, apareces como "visitante"

---

### 🧪 Prueba 11: Desabordar un Viaje 🆕

**Objetivo**: Verificar que un pasajero puede desabordar un viaje

**Pasos**:
1. Iniciar sesión con Usuario Test (que está a bordo de ALERT456)
2. Ir a "Viaje Actual" y hacer clic en ALERT456
3. En el header, hacer clic en **"Desabordar"** (botón naranja con UserMinus)
4. Confirmar en el alert (advierte que perderás gestión de contactos)

**Resultado Esperado**:
- ✅ Redirige a "Mis Viajes"
- ✅ ALERT456 ya NO aparece en "Viaje Actual"
- ✅ Los contactos notificados se pierden (ya no eres pasajero)
- ✅ El cambio persiste al recargar
- ✅ Si vuelves a entrar al viaje, apareces como "visitante"
- ✅ Puedes volver a abordar el viaje si quieres

---

## 🐛 Verificación de Bugs Corregidos

### ✅ Bug Corregido 1: Ana no veía vista de pasajero
**Antes**: Ana entraba por "Ver Detalles" y no veía contactos  
**Ahora**: Ana SIEMPRE ve vista de pasajero porque está a bordo

### ✅ Bug Corregido 2: Recarga completa al cambiar contactos
**Antes**: `window.location.reload()` recargaba toda la página  
**Ahora**: Solo se actualiza el componente con `refreshKey`

### ✅ Bug Corregido 3: Datos no persistían
**Antes**: Recargar navegador perdía cambios  
**Ahora**: TODO se guarda en localStorage

---

## 📊 Estados de Usuario

| Estado | Badge | Gestionar Contactos | Botones Disponibles | Dónde Aparece |
|--------|-------|---------------------|---------------------|---------------|
| **A Bordo** (Passenger) | 🟢 Verde | ✅ SÍ | "Desabordar", "Compartir" | "Viaje Actual" / "Viajes Pasados" |
| **Siguiendo** (Follower) | 🔵 Azul | ❌ NO | "Dejar de Seguir", "Compartir" | "Viajes que Sigo" |
| **Visitante** (Visitor) | ⚪ Sin badge | ❌ NO | "Dar Seguimiento", "Compartir" | Solo en primera visita |

---

## 🔄 Flujo de Usuario Completo

```mermaid
graph TD
    A[Login] --> B[Buscar Viajes]
    B --> C{Acción}
    C -->|Abordar Viaje| D[A Bordo]
    C -->|Ver Detalles| E{Ya está a bordo?}
    E -->|Sí| D
    E -->|No| F[Visitante]
    F -->|Dar Seguimiento| G[Siguiendo]
    D --> H[Gestionar Contactos ✅]
    G --> I[Solo observar]
```

---

## 🎯 Criterios de Éxito

✅ Todos los datos persisten en localStorage  
✅ No hay recargas de página innecesarias  
✅ Detección automática de estado correcto  
✅ Contactos se gestionan sin problemas  
✅ Diferenciación clara entre "Abordar" y "Seguir"  

---

**Última actualización**: 26 de octubre, 2025
