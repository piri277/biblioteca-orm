# 📚 Sistema de Biblioteca Digital - ORM con Sequelize

Este proyecto implementa el backend de datos para una plataforma de biblioteca digital utilizando **Node.js**, **Sequelize ORM** y **SQLite** como motor de base de datos en archivo local.

El desarrollo aplica las mejores prácticas de diseño de software e ingeniería de datos, implementando el **Patrón Repository**, gestión atómica de transacciones para operaciones críticas, restricciones avanzadas a nivel de modelo y optimización de consultas con `Eager Loading` para erradicar el problema de rendimiento N+1.

---

##  Stack Tecnológico

- **Runtime:** Node.js (v18+)
- **ORM:** Sequelize v6
- **Base de Datos:** SQLite3 (Archivo local)
- **Gestor de Paquetes:** pnpm

---

## ✨ Características Principales

- **Patrón Repository:** Desacoplamiento total entre la lógica de acceso a datos y la lógica de aplicación.
- **Transacciones Atómicas:** Garantiza que los préstamos y devoluciones sean consistentes (o se hace todo, o no se hace nada).
- **Prevención de N+1:** Implementación de `Eager Loading` mediante `include` para optimizar el rendimiento de las consultas.
- **Reglas de Negocio Robustas:**
    - Control estricto de stock de copias.
    - Validaciones a nivel de base de datos (Unique ISBN, Email format).
    - Gestión de estados de actividad para libros y usuarios.

---

## 📐 Estructura del Proyecto

```text
biblioteca-orm/
├── config/            # Configuración de Sequelize y conexión a BD
├── models/            # Entidades del dominio y archivo index de asociaciones
├── repositories/      # Capa de datos con lógica de negocio transaccional
├── seeders/           # Script de datos iniciales
├── app.js             # Punto de entrada y script de pruebas
└── biblioteca.sqlite  # Base de datos generada (ignorado en git)
```

---

## ⚙️ Instalación y Uso

### 1. Requisitos
- Node.js v18+ 
- pnpm (`npm install -g pnpm`)

### 2. Configuración Inicial
Instale las dependencias y autorice la compilación de los módulos nativos de SQLite:
```bash
pnpm install
pnpm approve-builds sqlite3
```

### 3. Preparar la Base de Datos
Cree las tablas e inserte los datos de prueba iniciales:
```bash
pnpm seed
```

### 4. Ejecutar Demostración
Inicie el flujo de pruebas en consola para validar el sistema:
```bash
pnpm start
```

---

## 🧪 Flujo de Pruebas Incluido

Al ejecutar `pnpm start`, el sistema realiza automáticamente las siguientes validaciones:

1.  **Consulta Optimizada:** Lista libros y autores resolviendo relaciones en una única sentencia SQL.
2.  **Validación de Stock:** Intenta realizar un préstamo de un libro sin copias (ID: 5) y verifica que el sistema lo impida.
3.  **Transaccionalidad:** Registra un préstamo exitoso, decrementando el stock de forma atómica.
4.  **Integridad de Devolución:** Registra el retorno de un libro, marcando la fecha real y restaurando el stock automáticamente.
5.  **Auditoría:** Lista los préstamos que aún permanecen activos en el sistema.