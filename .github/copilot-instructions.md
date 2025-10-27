# Travesía - AI-Powered Travel Safety Application

## Project Overview
This is an AI-first travel guardian application for interprovincial bus passengers in Peru. The system uses AI to predict ETAs, detect anomalies, and proactively communicate with families.

## Technology Stack
- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Animations**: Framer Motion
- **Maps**: Google Maps API (integration ready)
- **State Management**: React Context API / Zustand

## Key Features
1. **AI Prediction Engine**: Dynamic ETA calculation using GPS, traffic, historical data, and news feeds
2. **Proactive Communication**: AI-generated messages to family members
3. **Anomaly Detection**: Route deviation and safety alerts
4. **Multi-dashboard**: Passenger, Family, and Admin views
5. **Real-time Tracking**: SUTRAN GPS integration ready

## Development Guidelines
- Use TypeScript for all components
- Follow mobile-first responsive design
- Implement accessibility features (ARIA labels)
- Use Tailwind CSS utility classes
- Keep components modular and reusable
- Prioritize performance and real-time updates

## Color Scheme
- **Primary (Safety)**: Blue (#1E40AF, #3B82F6)
- **Success/Active**: Green (#059669, #10B981)
- **Warning**: Orange (#EA580C, #F97316)
- **Danger/Alert**: Red (#DC2626, #EF4444)
- **Neutral**: Gray scale for text and backgrounds

## API Integration Points (Future)
- SUTRAN GPS API
- Google Maps / Waze Traffic API
- News aggregation (Twitter, RPP)
- SMS/WhatsApp for family notifications
