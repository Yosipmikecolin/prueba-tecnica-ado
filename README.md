# Prueba Técnica - Gestor de Tareas

Bienvenido a la presentación de mi solución para la prueba técnica de **ADO Technologies**. Este proyecto consiste en una aplicación de visor de tareas construida con un stack moderno, enfocado en buenas prácticas, rendimiento y experiencia de usuario.

## 🚀 Descripción del Proyecto

La aplicación permite a los usuarios visualizar sus tareas diarias de manera eficiente. Las funcionalidades principales incluyen:

- Visualización de lista de tareas con estados (Pendiente/Completada).
- Filtrado de tareas por estado.
- Visualización de detalles de cada tarea y del usuario asignado.
- Diseño moderno y responsive adaptado a diferentes dispositivos.

## 🛠️ Tecnologías Utilizadas

El proyecto ha sido construido utilizando las siguientes tecnologías:

- **React 19**: Biblioteca principal para la construcción de interfaces de usuario.
- **TypeScript**: Para añadir tipado estático y robustez al código.
- **Vite**: Entorno de desarrollo ultrarrápido y herramienta de construcción.
- **Tailwind CSS 4**: Framework de utilidades para un diseño rápido y consistente.
- **Radix UI**: Primitivas de UI accesibles y sin estilos para componentes complejos (Dialogs, Selects, etc.).
- **Lucide React**: Biblioteca de iconos ligera y consistente.
- **ESLint**: Para asegurar la calidad y consistencia del código.

## 🏗️ Instalación y Ejecución

Sigue estos pasos para ejecutar el proyecto en tu entorno local:

1.  **Clonar el repositorio**:

    ```bash
    git clone https://github.com/Yosipmikecolin/prueba-tecnica-ado.git
    cd prueba-tecnica-ado
    ```

2.  **Instalar dependencias**:
    Asegúrate de tener instalado `node` y `pnpm` (recomendado).

    ```bash
    pnpm install
    # o si usas npm
    npm install
    ```

3.  **Ejecutar servidor de desarrollo**:

    ```bash
    pnpm run dev
    # o si usas npm
    npm run dev
    ```

4.  **Abrir en el navegador**:
    La aplicación estará disponible en `http://localhost:5173`.

## 💡 Decisiones Técnicas Importantes

1.  **Arquitectura de Componentes**: Se ha optado por una estructura modular, separando componentes de UI reutilizables (en `components/ui`) de los componentes de negocio (`components/task-*`). Esto facilita el mantenimiento y la escalabilidad.
2.  **Gestión de Estado**: Se utiliza el estado local de React (`useState`) para la gestión de la UI y los datos de las tareas, manteniendo la simplicidad y evitando la complejidad innecesaria de librerías globales para este alcance.
3.  **Estilizado**: El uso de Tailwind CSS permite una iteración rápida en el diseño y asegura un bundle final optimizado. Se ha configurado para soportar un diseño responsive desde el principio.
4.  **Tipado Estrict**: Se han definido interfaces claras (`Task`, `AppUser`) para garantizar la integridad de los datos a lo largo de la aplicación.

## 🔗 Demo en Vivo

Puedes ver el proyecto desplegado aquí: **[Enlace a la Demo](https://prueba-tecnica-ado.vercel.app/)** (Placeholder)

---

## ❓ Preguntas y Respuestas (Q&A)

A continuación, presento las respuestas a las preguntas planteadas en la prueba técnica:

### 1. Explica cómo funcionan los efectos en React con `useEffect`. ¿Qué representa el array de dependencias y qué sucede si lo omites?

`useEffect` permite ejecutar efectos secundarios en componentes funcionales (como llamadas a API, suscripciones o manipulación del DOM).

- **Array de dependencias (`[]`)**: Controla cuándo se ejecuta el efecto.
  - Si está **vacío** (`[]`), el efecto solo se ejecuta una vez al montar el componente (similar a `componentDidMount`).
  - Si tiene **variables** (`[prop, state]`), el efecto se ejecuta al montar y cada vez que alguna de esas variables cambia.
- **Si lo omites**: El efecto se ejecutará **después de cada renderizado** del componente, lo cual puede causar problemas de rendimiento o bucles infinitos si el efecto actualiza el estado.

### 2. ¿Cuál es la diferencia entre state y props?

- **Props (Propiedades)**: Son datos que se pasan **de padre a hijo**. Son de solo lectura (inmutables) para el componente que las recibe. Determinan la configuración inicial o visualización.
- **State (Estado)**: Es data **interna y privada** del componente que puede cambiar a lo largo del tiempo (por interacción del usuario, respuestas de red, etc.). Cuando el estado cambia, el componente se re-renderiza.

### 3. ¿Por qué no debes modificar el state directamente?

En React, el estado es inmutable. Si modificas el estado directamente (ej. `this.state.value = 5` o mutando un objeto state), React **no se enterará del cambio** y no disparará un nuevo renderizado. Esto deja la interfaz desactualizada respecto a los datos. Siempre se deben usar las funciones `setState` o el setter de `useState` para que React programe la actualización y el renderizado.

### 4. ¿Cuándo usarías `useState` vs `useReducer`?

- **`useState`**: Para estados simples, independientes (booleanos, strings, números) o cuando la lógica de actualización es sencilla.
- **`useReducer`**: Para estados complejos (objetos anidados), cuando el siguiente estado depende del anterior de forma complicada, o cuando hay múltiples sub-valores que cambian juntos. Es ideal para manejar lógica de estado más estructurada tipo máquina de estados.

### 5. ¿Qué son los custom hooks y cuándo crearías uno? Proporciona un ejemplo.

Los custom hooks son funciones de JavaScript que utilizan otros hooks de React y permiten **extraer y reutilizar lógica de estado** entre componentes.
**Cuándo crear uno**: Cuando tienes lógica duplicada en varios componentes (ej. hacer fetch de datos, manejar un formulario, escuchar eventos de ventana).
**Ejemplo**:

```javascript
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return width;
}
```

### 6. Diferencias entre `useMemo`, `useCallback` y `React.memo`. ¿Cuándo usar cada uno?

- **`useMemo`**: Memoriza el **resultado de una función** costosa. Úsalo para evitar cálculos pesados en cada render si las dependencias no han cambiado.
- **`useCallback`**: Memoriza la **definición de la función** misma. Úsalo cuando pasas funciones como props a componentes hijos optimizados (con `React.memo`) para evitar que se recreen y causen re-renderizados innecesarios.
- **`React.memo`**: Es un HOC (Higher Order Component) que memoriza un **componente entero**. Solo se re-renderiza si sus props cambian. Úsalo en componentes puros que reciben las mismas props frecuentemente.

### 7. ¿Cuándo usarías Context API vs prop drilling vs Redux?

- **Prop Drilling**: Pasar datos por props. Usar cuando los componentes están cerca en el árbol (padre -> hijo -> nieto). Es simple y explicito.
- **Context API**: Cuando necesitas compartir estado "global" o accesible por muchos componentes en diferentes niveles (ej. tema, usuario autenticado) sin pasar props manualmente. Ideal para estados de baja frecuencia de actualización.
- **Redux (Librería Global)**: Para aplicaciones grandes y complejas con mucho estado compartido dinámico, donde necesitas herramientas de debug robustas (DevTools), middlewares, o una arquitectura muy predecible. Puede ser excesivo para apps pequeñas.

### 8. Destructuring y Spread: Explicación y ejemplo.

- **Destructuring**: Extrae valores de arrays u objetos en variables distintas.
- **Spread (`...`)**: Expande un iterable (array, objeto) en elementos individuales.
  **Ejemplo en React**:

```javascript
// Destructuring de props
function Card({ title, content }) { ... }

// Spread para pasar props o actualizar estado inmutable
const newObj = { ...oldObj, updatedKey: 'value' };
<Component {...allProps} />
```

### 9. Promesas y Async/Await: Manejo de API con errores.

```javascript
useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await fetch("https://api.example.com/data");
      if (!response.ok) throw new Error("Error en la petición");
      const data = await response.json();
      setData(data);
    } catch (error) {
      setError(error.message);
      console.error("Falló la carga:", error);
    }
  };
  fetchData();
}, []);
```

### 10. Métodos de array más útiles en React.

- **`.map()`**: Fundamental para transformar arrays de datos en arrays de elementos JSX (renderizar listas).
- **`.filter()`**: Para mostrar solo un subconjunto de datos (ej. filtrar tareas completadas).
- **`.reduce()`**: Para derivar un valor único de una lista (ej. contar totales, sumar precios).
  **Ventaja**: Son métodos inmutables (retornan nuevos arrays), lo cual encaja perfectamente con el modelo de React.

### 11. ¿Cómo implementarías un diseño responsive en React?

1.  **CSS/Tailwind (Media Queries)**: La estrategia más común y performante. Usar clases de utilidad como `md:flex`, `lg:w-1/2` para adaptar el layout según el breakpoint. El renderizado es el mismo, solo cambia el estilo visual.
2.  **Renderizado Condicional (JS)**: Usar un hook como `useWindowSize` para renderizar componentes totalmente diferentes según el tamaño de pantalla (ej. `<MobileMenu />` vs `<DesktopSidebar />`). Es útil cuando la estructura del DOM cambia drásticamente.
