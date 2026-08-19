# Nuestra Historia

Una experiencia web interactiva y narrativa personal.

## Stack tecnológico

- **Frontend:** React + TypeScript + Vite + Framer Motion
- **Backend:** Cloudflare Workers + Hono
- **Deploy:** Cloudflare Workers (frontend + backend juntos)

## Estructura del proyecto

```
nuestra-historia/
├── src/              # Frontend React
│   ├── components/   # Componentes reutilizables
│   ├── pages/        # Páginas principales
│   ├── sections/     # Secciones de contenido
│   ├── hooks/        # Custom hooks
│   ├── services/     # Servicios y llamadas API
│   ├── types/        # Tipos TypeScript compartidos
│   ├── utils/        # Utilidades
│   └── styles/       # Estilos globales
├── worker/           # Backend Cloudflare Workers
├── public/           # Assets estáticos
│   ├── images/       # Imágenes (añadir aquí las personales)
│   ├── icons/        # Iconos
│   ├── audio/        # Audio
│   └── fonts/        # Fuentes
├── api/              # Tipos y contratos de la API
└── tests/            # Tests
```

## Comandos

```bash
# Desarrollo local
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview

# Deploy a Cloudflare
npm run deploy
```

## Configuración inicial

### 1. Clonar y preparar

```bash
git clone <tu-repositorio>
cd nuestra-historia
npm install
```

### 2. Variables de entorno

Copia `.env.example` a `.env` y rellena los valores:

```bash
cp .env.example .env
```

### 3. Autenticación en Cloudflare

Para poder hacer deploy, necesitas autenticarte con tu cuenta de Cloudflare:

```bash
npx wrangler login
```

### 4. Desarrollo local

```bash
npm run dev
```

### 5. Deploy

```bash
npm run deploy
```

## Conectar a GitHub

Si aún no tienes un repositorio remoto:

```bash
# Crear repositorio en GitHub primero, luego:
git remote add origin https://github.com/FranRodriguezVidal/nuestra-historia.git
git branch -M main
git push -u origin main
```

## Añadir contenido personal

### Imágenes
Coloca tus fotografías en `public/images/`.

### Capítulos
Edita los archivos en `src/pages/chapters/` para añadir tu historia.

### Configuración
Edita `src/utils/content.ts` para cambiar textos placeholder por los reales.

## Variables de entorno necesarias

Ver `.env.example` para la lista completa.

---

> Este proyecto es personal y privado. No incluir secretos, claves ni fotografías personales en el repositorio.
