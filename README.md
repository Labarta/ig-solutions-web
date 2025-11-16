# IG Solutions · Plataforma Web de Bienestar Integral

Aplicación web desarrollada por **Ivan M. Garcia · Software Engineer** para gestionar planes personalizados de salud, nutrición y entrenamiento. Construida con React + Vite y Tailwind CSS, totalmente en español y adaptada a desktop y mobile.

## 🎯 Características principales

- Onboarding inteligente con cálculo de **IMC**, **TDEE** y meta calórica.
- Selección dinámica de entorno (Gimnasio, Casa, Aire Libre) y tipo de entrenamiento.
- Plan diario de comidas con tarjetas visuales, biblioteca de recetas filtrable e imágenes reales.
- Rutinas con imágenes, checklist de progreso y sincronización con preferencias.
- Seguimiento de peso con soporte de unidades **kg/lb** y altura **cm/pies**.
- Persistencia local (`localStorage`) para evitar repetir el onboarding.
- UI con navegación responsive (sidebar en desktop y bottom nav en mobile), iconos Lucide y animaciones (toasts + confetti).

## 🧱 Stack

| Capa | Tecnología |
|------|------------|
| Frontend | React 18 + Vite |
| Estilos | Tailwind CSS 3 + diseño mobile-first |
| Iconos | Lucide React |
| Estado/Persistencia | React Hooks + `localStorage` |
| Utilidades | canvas-confetti, react-hot-toast |

## 📂 Estructura

```
IGFitnessWeb/
├── src/
│   ├── App.jsx            # Flujo completo (onboarding, plan y dashboard)
│   ├── data/mockData.js   # Recetas, rutinas y catálogos simulados
│   ├── utils/calculations.js # Cálculos de IMC, TDEE y meta calórica
│   └── index.css          # Estilos base + fuentes
├── public/
├── package.json
├── tailwind.config.js
└── README.md (este archivo)
```

## 🚀 Cómo ejecutar

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en desarrollo
npm run dev

# 3. Build para producción
npm run build
```

La app levanta en `http://localhost:5173/`.

## 🧪 Buenas prácticas incluidas

- Estructura de componentes clara y separada por secciones.
- Configuración de ESLint y Tailwind lista para PRs.
- Campos, textos y notificaciones completamente en español.

## 📝 Autores

- **IG Solutions**
- **Ivan M. Garcia — Software Engineer**

Si deseas colaborar o extender el proyecto, abre un Pull Request o crea un issue en el repositorio oficial.
