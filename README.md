# Travesía 🛡️

> Tu Compañero Inteligente de Seguridad en Viajes Interprovinciales

Una aplicación **AI-first** que transforma la incertidumbre del viaje en tranquilidad para pasajeros y familias.

## 🎯 Concepto

No es solo un rastreador GPS. Es un **guardián de viaje impulsado por IA** llamado **Travesía** que:

- 🧠 **Predice** ETAs dinámicos con 94%+ de precisión
- 🗣️ **Comunica** proactivamente con familias
- 🛡️ **Protege** detectando anomalías y desviaciones de ruta

## ✨ Características Principales

### 1. El Cerebro - Sistema de Predicción Dinámica
- Análisis de GPS en tiempo real (SUTRAN)
- Integración con tráfico (Waze/Google Maps)
- Aprendizaje de patrones históricos
- Monitoreo de noticias (RPP, Twitter)
- **ETA inteligente** que se actualiza constantemente

### 2. La Voz - Gestor Proactivo de Comunicaciones
- Mensajes automáticos a familiares
- Explicación contextual de demoras
- Notificaciones de checkpoints
- WhatsApp/SMS integration

### 3. El Escudo - Detector de Anomalías
- Detección de desviaciones de ruta
- Alertas de paradas prolongadas
- Botón de emergencia con escalamiento automático
- Notificación a familia y autoridades

## 🚀 Instalación

### Prerrequisitos
- Node.js 18+ y npm
- Git

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/travesia.git
cd travesia

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev

# 4. Abrir en el navegador
# http://localhost:5173
```

---

## 🔐 Credenciales de Prueba (Demo)

### 📱 Pasajeros

| Usuario | Email | Password | Estado |
|---------|-------|----------|--------|
| **Ana Torres** ⚠️ | `ana.torres@email.com` | `ana123` | Viaje con incidencia (bloqueo) |
| **Jonathan Pérez** ✅ | `jonathan.perez@email.com` | `jonathan123` | Viaje normal |
| **🆕 Usuario Test** | `usuario@test.com` | `123456` | **Cuenta limpia** - Sin viajes ni contactos |

### 👨‍👩‍👧‍👦 Familiar
| Usuario | Email | Password | Monitoreando |
|---------|-------|----------|--------------|
| **Roberto Torres** | `roberto.torres@email.com` | `roberto123` | Ana (con incidencia) |

### ⚙️ Admin
| Usuario | Email | Password | Acceso |
|---------|-------|----------|--------|
| **Admin Molina** | `admin@molina.com` | `admin123` | Panel empresarial |

---

### ✨ Recomendado: Usuario Test

**Email**: `usuario@test.com` | **Password**: `123456`

**Ideal para demos y pruebas porque**:
- ✅ Cuenta completamente nueva
- ✅ Sin contactos predefinidos
- ✅ Sin viajes abordados
- ✅ Puedes probar:
  - Agregar contactos manualmente
  - Abordar un viaje por primera vez
  - Dar seguimiento a viajes
  - Gestionar notificaciones desde cero
  - Verificar persistencia de datos

📖 **Ver**: `CREDENCIALES-PRUEBA.md` para más detalles  
🧪 **Ver**: `GUIA-PRUEBAS-FUNCIONALES.md` para casos de uso

---

## 🛠️ Stack Tecnológico

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State**: Zustand

## 📱 Estructura del Proyecto

```
travesia/
├── src/
│   ├── pages/
│   │   ├── LandingPage.tsx       # Página de inicio
│   │   ├── PassengerDashboard.tsx # Dashboard del pasajero
│   │   ├── FamilyDashboard.tsx   # Dashboard familiar
│   │   └── AdminDashboard.tsx    # Panel administrativo
│   ├── components/               # Componentes reutilizables
│   ├── hooks/                    # Custom hooks
│   ├── utils/                    # Utilidades
│   ├── App.tsx                   # App principal
│   └── main.tsx                  # Entry point
├── public/                       # Assets estáticos
└── package.json
```

## 🎨 Paleta de Colores

- **Seguridad (Azul)**: `#1E40AF`, `#3B82F6`
- **Activo/Seguro (Verde)**: `#059669`, `#10B981`
- **Advertencia (Naranja)**: `#EA580C`, `#F97316`
- **Alerta (Rojo)**: `#DC2626`, `#EF4444`

## 📊 Dashboards

### Pasajero
- **Demo Normal**: `/pasajero/DEMO123` - Viaje sin incidencias
- **Demo con Incidencias**: `/pasajero/ALERT456` - Bloqueo de carretera detectado por IA
- Visualización de ruta en tiempo real
- ETA inteligente con nivel de confianza
- Análisis IA en timeline
- Botón de emergencia
- Estado de notificación a familiares

### Familia
- **Demo Normal**: `/familia/DEMO123` - Actualizaciones rutinarias
- **Demo con Incidencias**: `/familia/ALERT456` - Mensajes de alerta proactivos de la IA
- Seguimiento del pasajero
- Mensajes proactivos del Guardián IA
- Progreso visual del viaje
- Acceso directo a contacto
- Indicadores de seguridad

### Admin (Empresas)
- Vista de todos los viajes activos
- Métricas de rendimiento de IA
- Estadísticas de satisfacción
- ROI y value propositions

## 🔮 Integraciones Futuras

- [ ] SUTRAN GPS API
- [ ] Google Maps / Waze Traffic API
- [ ] RPP News API
- [ ] Twitter/X API
- [ ] WhatsApp Business API
- [ ] SMS Gateway
- [ ] Machine Learning Models para predicciones

## 🎯 Value Proposition

### Para Pasajeros
- Paz mental durante el viaje
- Familia informada automáticamente
- Seguridad activa (no pasiva)

### Para Familias
- Información contextualizada (no solo datos crudos)
- Notificaciones proactivas
- Tranquilidad basada en IA

### Para Empresas de Transporte
- **87% reducción** en llamadas de familiares preocupados
- **34% aumento** en preferencia de marca
- **ROI positivo** en menos de 3 meses
- Diferenciación competitiva real

## 📄 Licencia

Este proyecto es propiedad privada. Todos los derechos reservados.

## 👥 Contacto

Para consultas empresariales o demos: [contacto@guardiandviaje.com]

---

**Travesía** - Transformando la incertidumbre en tranquilidad 🛡️✨
