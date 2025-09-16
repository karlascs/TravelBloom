# 🌍 TravelBloom - Aplicación de Recomendaciones de Viaje

Una aplicación web moderna y elegante para descubrir destinos de viaje únicos alrededor del mundo, desarrollada con arquitectura MVC pura (JavaScript, HTML, CSS).

## ✨ Características

- 🔍 **Búsqueda inteligente** por categorías (playas, templos, países, ciudades)
- 🎨 **Diseño moderno** con tema oscuro y efectos visuales
- 📱 **Totalmente responsive** - funciona en móviles y desktop
- ⏰ **Horarios locales** en tiempo real para cada destino
- 🌊 **Imágenes de fondo** hermosas con efectos parallax
- 🚀 **Scroll automático** a resultados de búsqueda
- 🎭 **Animaciones suaves** y transiciones elegantes

## 🏗️ Arquitectura

Este proyecto implementa el patrón **MVC (Modelo-Vista-Controlador)** con JavaScript puro:

- **📁 Model** (`model/model.js`) - Gestión de datos y lógica de búsqueda
- **👁️ View** (`view/view.js`) - Renderizado de interfaz y elementos DOM
- **🎮 Controller** (`controller/controller.js`) - Manejo de eventos y coordinación

## 📂 Estructura del Proyecto

```
travelRecommendation/
├── 📄 index.html              # Página de inicio
├── 📁 pages/                  # Páginas de la aplicación
│   ├── travel_recommendation.html  # Página principal de búsqueda
│   ├── about.html             # Sobre nosotros
│   └── contact.html           # Contacto
├── 📁 public/                 # Recursos públicos
│   ├── styles.css             # Estilos CSS principales
│   ├── destinations.json      # Base de datos de destinos
│   └── *.png, *.svg          # Imágenes y iconos
├── 📁 model/                  # Lógica de datos
│   └── model.js              # Modelo MVC
├── 📁 view/                   # Interfaz de usuario
│   └── view.js               # Vista MVC
├── 📁 controller/            # Control de eventos
│   └── controller.js         # Controlador MVC
└── 📄 package.json           # Configuración de Node.js
```

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js 14+ instalado
- Navegador web moderno

### Pasos para ejecutar

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/travelRecommendation.git
cd travelRecommendation
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar servidor de desarrollo**
```bash
npm start
```

4. **Abrir en navegador**
```
http://localhost:3000/pages/travel_recommendation.html
```

## 🔍 Funcionalidades de Búsqueda

La aplicación permite buscar por:

- **🏖️ Playas**: "playa", "playas"
- **🏛️ Templos**: "templo", "templos"  
- **🌎 Países**: "país", "países", "pais", "paises"
- **🏙️ Ciudades**: "ciudad", "ciudades"
- **🔤 Búsqueda libre**: Por nombre, país o descripción

### Ejemplos de búsqueda:
- `"playa"` → Muestra todas las playas disponibles
- `"brasil"` → Muestra destinos relacionados con Brasil
- `"sydney"` → Encuentra la ciudad de Sydney
- `"templo"` → Lista todos los templos

## 🌐 Destinos Disponibles

La aplicación incluye **12 destinos** cuidadosamente seleccionados:

### 🏖️ Playas
- Playa del Carmen, México
- Copacabana, Brasil  
- Bondi Beach, Australia

### 🏛️ Templos
- Templo Sensoji, Japón
- Templo del Cielo, China
- Angkor Wat, Camboya

### 🌎 Países
- Australia
- Brasil
- Italia
- Tailandia

### 🏙️ Ciudades
- Sydney, Australia
- Río de Janeiro, Brasil

## 🎨 Características de Diseño

- **🌙 Tema oscuro** elegante y moderno
- **🎨 Paleta de colores** verde turquesa (#1abc9c) y grises
- **📸 Imágenes de fondo** de Viña del Mar con efecto parallax
- **🃁 Cards responsivas** con efectos hover
- **✨ Animaciones CSS** suaves y profesionales
- **📱 Mobile-first** approach

## 🛠️ Tecnologías Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Arquitectura**: Patrón MVC puro
- **Servidor**: http-server (Node.js)
- **Control de versiones**: Git
- **Metodología**: Mobile-first, Progressive Enhancement

## 👤 Autor

Desarrollado con ❤️ para el curso Full Stack de IBM

---

**¡Explora el mundo con TravelBloom! 🌍✈️**
- Modifica el archivo `styles.css` para cambiar el diseño visual.

## Créditos
- Proyecto educativo para CognitiveClass.ai
- Desarrollado por [Tu Nombre]
