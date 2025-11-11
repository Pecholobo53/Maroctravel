# 🏖️ Maroctravel - Guía Completa para Viajar por Libre a Marruecos

Web moderna y profesional sobre viajar por libre a Marruecos, con diseño inspirado en landing pages educativas modernas.

## ✨ Características

### 🎨 Diseño y UX
- **Diseño moderno** con gradientes y animaciones sutiles
- **Responsive** 100% - perfecto en móvil, tablet y desktop
- **Animaciones** con Framer Motion
- **Paleta de colores** inspirada en Chefchaouen (azules, dorados, terracota)
- **Tipografía** elegante: Inter + Playfair Display

### 📱 Secciones Implementadas

#### Homepage
- ✅ Hero Section con imagen de fondo y CTAs
- ✅ Características (4 cards con iconos)
- ✅ Destinos Populares (grid 3x2 interactivo)
- ✅ Rutas Recomendadas (carousel/slider)
- ✅ Calculadora de Presupuesto (interactiva)
- ✅ FAQ (acordeón expandible)
- ✅ Newsletter (formulario con animación)

#### Navegación
- ✅ Navbar sticky con blur effect
- ✅ Menú móvil hamburguesa
- ✅ Footer completo con links y redes sociales

#### Páginas
- ✅ `/destinos` - Grid de destinos con info detallada
- ✅ `/rutas` - Página de rutas
- ✅ `/guias` - Guías prácticas
- ✅ `/blog` - Blog de viajes
- ✅ `/herramientas` - Calculadora de presupuesto y más

### 🚀 Stack Tecnológico

- **Framework**: Next.js 16 con App Router
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS (v4)
- **Animaciones**: Framer Motion
- **Iconos**: React Icons (Feather Icons)
- **Fuentes**: Inter + Playfair Display (Google Fonts)
- **Optimización**: Next Image para imágenes

## 📦 Instalación y Uso

### Prerequisitos
- Node.js 18+ y npm

### Instalar Dependencias
```bash
npm install
```

### Ejecutar en Desarrollo
```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Compilar para Producción
```bash
npm run build
npm start
```

### Otros Comandos
```bash
npm run lint       # Ejecutar linter
npm run typecheck  # Verificar tipos TypeScript
```

## 🎨 Paleta de Colores

```css
--primary: #2563eb           /* Azul Chefchaouen */
--primary-dark: #1e40af      
--primary-light: #60a5fa     
--accent-gold: #f59e0b       /* Dorado desierto */
--accent-terracotta: #dc2626 /* Terracota marroquí */
```

## 📁 Estructura del Proyecto

```
maroctravel/
├── app/
│   ├── page.tsx              # Homepage
│   ├── layout.tsx            # Layout principal con SEO
│   ├── globals.css           # Estilos globales
│   ├── destinos/
│   │   └── page.tsx
│   ├── rutas/
│   │   └── page.tsx
│   ├── guias/
│   │   └── page.tsx
│   ├── blog/
│   │   └── page.tsx
│   └── herramientas/
│       └── page.tsx
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── sections/
│       ├── Hero.tsx
│       ├── Features.tsx
│       ├── PopularDestinations.tsx
│       ├── RecommendedRoutes.tsx
│       ├── BudgetCalculator.tsx
│       ├── FAQ.tsx
│       └── Newsletter.tsx
│
├── public/
│   └── images/
│       ├── destinos/
│       ├── hero/
│       ├── rutas/
│       └── blog/
│
└── package.json
```

## 🖼️ Imágenes

Actualmente el sitio usa imágenes de Unsplash vía URL. Para producción:

1. Descarga imágenes de alta calidad de Marruecos
2. Guárdalas en `/public/images/`
3. Actualiza las rutas en los componentes
4. Usa Next Image para optimización automática

## 🔧 Personalización

### Cambiar Colores
Edita las variables CSS en `app/globals.css`:

```css
:root {
  --primary: tu-color-primario;
  --accent-gold: tu-color-acento;
  ...
}
```

### Agregar Nuevos Destinos
Edita el array `destinations` en `app/destinos/page.tsx`

### Modificar Rutas
Edita el array `routes` en `components/sections/RecommendedRoutes.tsx`

### Actualizar FAQs
Edita el array `faqs` en `components/sections/FAQ.tsx`

## 🚀 Deploy

### Vercel (Recomendado)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Subir carpeta .next al dashboard de Netlify
```

### Otros Hosts
El sitio es un proyecto Next.js estándar y puede desplegarse en cualquier plataforma que soporte Node.js.

## 📈 Optimización SEO

- ✅ Meta tags optimizados en `app/layout.tsx`
- ✅ Open Graph para redes sociales
- ✅ Twitter Cards
- ✅ Sitemap automático con Next.js
- ✅ Robots.txt configurado
- ✅ Estructura semántica HTML5
- ✅ Imágenes con alt text

## 🌟 Features Futuras

- [ ] Sistema de búsqueda de destinos
- [ ] Mapa interactivo con Mapbox/Leaflet
- [ ] Sistema de reviews de usuarios
- [ ] Integración con Instagram API
- [ ] Generador de itinerarios con drag & drop
- [ ] Exportar rutas a PDF
- [ ] Multi-idioma (inglés, francés)
- [ ] Dark mode
- [ ] PWA (Progressive Web App)
- [ ] Blog con CMS (Contentful/Sanity)

## 📝 Licencia

Este proyecto es de uso libre para fines educativos y comerciales.

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Por favor:

1. Fork el repositorio
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📞 Soporte

Para preguntas o soporte:
- Email: contacto@maroctravel.com
- Twitter: @maroctravel
- Instagram: @maroctravel

---

**Maroctravel** - Descubre Marruecos por tu cuenta 🏜️

*Hecho con ❤️ para viajeros independientes*
