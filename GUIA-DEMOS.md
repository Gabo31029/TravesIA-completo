# 🚀 Guía de Demos - Travesía

## 📍 Rutas Disponibles

### 🏠 Página Principal
**URL**: `http://localhost:3000/`

Muestra el landing page con:
- Hero animado con el logo de Travesía
- Las 3 características principales de la IA:
  - 🧠 **El Cerebro**: Predicción dinámica
  - 🗣️ **La Voz**: Comunicación proactiva  
  - 🛡️ **El Escudo**: Detector de anomalías
- Dos botones de demo: Normal y con Incidencias

---

## ✅ DEMO 1: Viaje Normal (Sin Incidencias)

### Pasajero: `http://localhost:3000/pasajero/DEMO123`
**Escenario**: Jonathan Pérez viaja de Lima a Huancayo

**Características**:
- ✅ Status: Viaje en curso
- ✅ Progreso: 65% completado
- ✅ Velocidad: 45 km/h
- ✅ ETA: 21:45 (15 min de retraso por tráfico leve)
- ✅ Confianza IA: 94%
- ✅ Ubicación: La Oroya, Junín

**Insights de IA**:
1. Tráfico moderado detectado (+15 min)
2. Ruta normal, sin anomalías
3. Predicción actualizada con datos de Waze

### Familia: `http://localhost:3000/familia/DEMO123`
**Características**:
- Mensajes proactivos del guardián
- Timeline de eventos normal
- ETA claro y visible
- Indicadores de seguridad en verde

---

## ⚠️ DEMO 2: Viaje con Incidencias (Caso Real)

### Pasajero: `http://localhost:3000/pasajero/ALERT456`
**Escenario**: Ana Torres viaja de Lima a Huaraz - BLOQUEO DE CARRETERA DETECTADO

**Características**:
- ⚠️ Status: ALERTA
- ⚠️ Progreso: 42% (DETENIDO)
- ⚠️ Velocidad: 0 km/h
- ⚠️ ETA: 00:30 (+2h 30min de retraso)
- ⚠️ Confianza IA: 88%
- ⚠️ Ubicación: Km 178 - Carretera Central (Detenido)

**Insights de IA (Orden cronológico)**:
1. 🔴 **ALERTA**: Bloqueo de carretera detectado por RPP Noticias
2. 📰 **Noticia confirmada**: "Manifestantes protestan en Km 178"
3. 🧠 **IA analizando**: Histórico de bloqueos (2.5h promedio), rutas alternativas
4. 👥 **Familia notificada**: Mensaje automático enviado a 3 familiares
5. ✅ **Seguridad confirmada**: Bus en posición segura con otros 15 vehículos

**Lo que la IA detectó automáticamente**:
- GPS detenido por 12+ minutos
- Cruce de información RPP Noticias + Twitter
- Protestas de comuneros en la zona
- PNP en camino para dialogar
- Recálculo de ETA basado en historial

### Familia: `http://localhost:3000/familia/ALERT456`
**Características**:
- ⚠️ Banner de alerta prominente
- 📢 Mensajes explicativos y contextualizados
- 🔄 Actualizaciones en tiempo real
- ✅ Tranquilidad: "Ana está segura"

**Timeline de mensajes (Lo más reciente primero)**:
1. **Hace 1 min**: Actualización - Posible desbloqueo en 45-60 min
2. **Hace 6 min**: ⚠️ ALERTA - Bloqueo confirmado, Ana está segura
3. **Hace 9 min**: Noticia RPP detectada automáticamente
4. **Hace 11 min**: IA recalculando escenarios
5. **Hace 15 min**: Seguridad confirmada - Posición segura
6. **Hace 22 min**: Checkpoint normal (antes del bloqueo)
7. **14:00**: Inicio del viaje

**Diferencia Clave**: 
- ❌ App normal: "Bus detenido" → Pánico
- ✅ Travesía IA: "Bus detenido en Km 178 por bloqueo de manifestantes. Ana está segura con otros vehículos. PNP dialogando. Nueva ETA: 00:30" → Información + Tranquilidad

---

## 👨‍💼 Panel Administrativo

**URL**: `http://localhost:3000/admin`

**Características**:
- 📊 Stats de viajes activos (24 viajes)
- 📈 Precisión de IA: 94.3%
- 🎯 Detección de anomalías: 98.7%
- 💚 Satisfacción familias: 96.1%
- 📋 Tabla de viajes en tiempo real
- 💼 Value proposition para empresas

**Métricas Clave**:
- 87% reducción en llamadas de familiares
- 34% aumento en preferencia de marca
- ROI positivo en <3 meses

---

## 🎯 Puntos Clave de la Demo

### Lo que hace único a Travesía:

1. **Detección Automática de Noticias**
   - RPP, Twitter, redes sociales
   - Correlación con ubicación GPS
   - Verificación cruzada de información

2. **Comunicación Contextualizada**
   - No solo "qué" → También "por qué" y "cuándo"
   - Mensajes proactivos a familia
   - Elimina la ansiedad con información clara

3. **Predicciones Inteligentes**
   - Usa historial de incidencias similares
   - Calcula escenarios múltiples
   - Confianza ajustada según factores

4. **Enfoque en Tranquilidad**
   - Prioriza comunicar seguridad
   - Explica situaciones complejas en lenguaje simple
   - Reduce carga emocional de la familia

---

## 🔄 Cómo Probar Ambos Demos

1. **Inicia el servidor**: `.\start-dev.bat`
2. **Abre el navegador**: `http://localhost:3000`
3. **Haz clic en**:
   - "Demo Normal" → Viaje sin problemas
   - "Demo con Incidencias ⚠️" → Caso de bloqueo
4. **Alterna entre vistas**:
   - Dashboard del Pasajero
   - Dashboard de la Familia

---

## 💡 Mensajes Clave para Pitch

**Para Pasajeros**:
- "Tu familia sabrá exactamente qué está pasando, sin que tengas que llamar"
- "Si hay un problema, la IA ya lo detectó y ya están informados"

**Para Familias**:
- "Ya no recibirás un simple 'el bus está detenido' que te asusta"
- "Recibirás: 'Detenido por bloqueo en Km 178. Está seguro. Nueva ETA: 00:30'"

**Para Empresas**:
- "87% menos llamadas de familiares preocupados"
- "Tu diferenciación competitiva es una IA que cuida, no solo rastrea"
- "ROI en menos de 3 meses"

---

**Travesía** - No es un rastreador. Es un guardián inteligente. 🛡️✨
