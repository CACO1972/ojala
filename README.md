# 🦷 Clínica Miró - Web Premium

Web oficial de Clínica Miró con diseño premium, diagnóstico AI y sistema de gestión de pacientes.

![Next.js](https://img.shields.io/badge/Next.js-15.1-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-black)

## ✨ Características

- **Diseño Premium** - Fondo de partículas WebGL doradas, tipografía elegante
- **Diagnóstico IA** - Orientación inicial basada en síntomas con streaming
- **Portal de Pacientes** - Autenticación OTP, historial de citas
- **Integración Dentalink** - API completa de gestión dental
- **Optimizado para Vercel** - Edge functions, ISR, SSR

## 🚀 Quick Start

```bash
# Clonar repositorio
git clone https://github.com/clinicamiro/web.git
cd web

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env.local
# Editar .env.local con tus keys

# Desarrollo
npm run dev

# Build producción
npm run build
npm start
```

## 📁 Estructura

```
clinicamiro/
├── app/
│   ├── api/
│   │   ├── auth/          # Autenticación OTP
│   │   ├── dentalink/     # APIs Dentalink
│   │   ├── diagnosis/     # Diagnóstico AI
│   │   └── leads/         # Gestión de leads
│   ├── diagnostico/       # Página de diagnóstico IA
│   ├── antiguo/           # Portal pacientes existentes
│   ├── nuevo/             # Flujo pacientes nuevos
│   ├── _components/
│   │   └── gl/            # Componentes WebGL
│   ├── globals.css        # Estilos globales
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Homepage
├── src/lib/               # Utilidades y constantes
├── public/
│   └── fonts/             # Fuentes Sentient
├── middleware.ts          # Middleware de auth
└── package.json
```

## 🎨 Branding

### Colores
| Color | Hex | Uso |
|-------|-----|-----|
| Negro | `#000000` | Fondo principal |
| Dorado | `#FFC700` | Acentos, CTAs |
| Blanco | `#FFFFFF` | Texto principal |
| Gris | `#424242` | Bordes |

### Tipografía
- **Títulos**: Sentient ExtraLight (200)
- **Itálicas**: Sentient Light Italic (300)
- **Monospace**: Geist Mono

### Partículas WebGL
Fondo animado con Three.js:
- 256x256 partículas doradas
- Efectos de profundidad de campo
- Movimiento orgánico con curl noise

## 🔧 Variables de Entorno

```bash
# Requeridas
OPENAI_API_KEY=          # Para diagnóstico IA
# o
ANTHROPIC_API_KEY=       # Alternativa

# Opcionales
DENTALINK_API_KEY=       # Integración Dentalink
SESSION_SECRET=          # Auth de sesiones
NEXT_PUBLIC_SUPABASE_URL= # Almacenamiento
```

## 🚢 Deploy en Vercel

1. Push a GitHub
2. Importar en [Vercel](https://vercel.com/new)
3. Configurar variables de entorno
4. Deploy automático

```bash
# O con Vercel CLI
vercel --prod
```

### Headers de Seguridad (configurados)
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin

## 📱 Responsive

- **Desktop**: Partículas WebGL completas
- **Mobile**: Optimizado con menos partículas
- **Reducir movimiento**: Respeta `prefers-reduced-motion`

## 🧪 Testing

```bash
npm run test      # Tests unitarios
npm run lint      # Linting
npm run type-check # TypeScript check
```

## 📄 Licencia

Propiedad de Clínica Miró © 2025

---

Desarrollado con ❤️ por HUMANA.AI
