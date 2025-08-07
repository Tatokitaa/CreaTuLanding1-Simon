# React E-commerce Landing Page

## Descripción
Este proyecto es una landing page para e-commerce desarrollada con React y Vite. Incluye los componentes básicos necesarios para construir una tienda online moderna y funcional.

## Características
- ✅ **NavBar**: Barra de navegación con logo, enlaces y widget del carrito
- ✅ **CartWidget**: Widget del carrito de compras con contador
- ✅ **ItemListContainer**: Contenedor principal que recibe props para mensajes de bienvenida
- ✅ **Diseño responsivo**: Adaptable a diferentes tamaños de pantalla
- ✅ **UI moderna**: Gradientes, animaciones y efectos visuales atractivos

## Estructura del Proyecto
```
src/
├── components/
│   ├── NavBar.jsx
│   ├── NavBar.css
│   ├── CartWidget.jsx
│   ├── CartWidget.css
│   ├── ItemListContainer.jsx
│   └── ItemListContainer.css
├── App.jsx
├── App.css
├── main.jsx
└── index.css
```

## Jerarquía de Componentes
- **App** (componente principal)
  - **NavBar** (barra de navegación)
    - **CartWidget** (widget del carrito)
  - **ItemListContainer** (contenedor principal con props)

## Instalación y Uso

### Prerrequisitos
- Node.js (versión 14 o superior)
- npm o yarn

### Instalación
```bash
npm install
```

### Desarrollo
```bash
npm run dev
```

### Build para producción
```bash
npm run build
```

### Preview del build
```bash
npm run preview
```

## Uso de Props
El componente `ItemListContainer` recibe una prop llamada `greeting` que se utiliza para mostrar un mensaje de bienvenida personalizado:

```jsx
<ItemListContainer greeting="¡Bienvenido a nuestra tienda!" />
```

## Tecnologías Utilizadas
- **React 18**: Biblioteca de JavaScript para interfaces de usuario
- **Vite**: Herramienta de build rápida y moderna
- **CSS3**: Estilos con gradientes, animaciones y efectos modernos
- **ES6+**: JavaScript moderno con módulos y sintaxis actual

## Próximas Características
- Catálogo de productos
- Sistema de categorías
- Carrito de compras funcional
- Integración con API de productos
- Sistema de autenticación

## Contribuir
1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia
Este proyecto está bajo la Licencia MIT.
