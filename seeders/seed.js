import sequelize from '../config/database.js';
import { Autor, Libro, Usuario, Prestamo } from '../models/index.js';

async function seed() {
  try {
    // R3: Sincroniza y recrea las tablas de forma ordenada respetando FK
    await sequelize.sync({ force: true });
    console.log("✔ Base de datos sincronizada correctamente.");

    // 1. Insertar Autores
    const a1 = await Autor.create({ nombre: 'Gabriel', apellido: 'García Márquez', nacionalidad: 'Colombiana' });
    const a2 = await Autor.create({ nombre: 'Brandon', apellido: 'Sanderson', nacionalidad: 'Estadounidense' });
    const a3 = await Autor.create({ nombre: 'J.K.', apellido: 'Rowling', nacionalidad: 'Británica' });

    // 2. Insertar Usuarios
    const u1 = await Usuario.create({ nombre: 'David Dev', email: 'david@orbis.com' });
    const u2 = await Usuario.create({ nombre: 'Carlos Pérez', email: 'carlos@mail.com' });

    // 3. Insertar Libros
    const l1 = await Libro.create({ titulo: 'Cien años de soledad', isbn: '978-0307474728', anio_publicacion: 1967, copias_disponibles: 3 });
    const l2 = await Libro.create({ titulo: 'El Imperio Final', isbn: '978-8466658904', anio_publicacion: 2006, copias_disponibles: 1 });
    const l3 = await Libro.create({ titulo: 'Harry Potter y la piedra filosofal', isbn: '978-8498387087', anio_publicacion: 1997, copias_disponibles: 5 });
    const l4 = await Libro.create({ titulo: 'El Camino de los Reyes', isbn: '978-8466657662', anio_publicacion: 2010, copias_disponibles: 2 });
    const l5 = await Libro.create({ titulo: 'El amor en los tiempos del cólera', isbn: '978-0307387264', anio_publicacion: 1985, copias_disponibles: 0 }); // Sin stock para pruebas

    // Asociar Relaciones N:M
    await l1.addAutor(a1);
    await l5.addAutor(a1);
    await l2.addAutor(a2);
    await l4.addAutor(a2);
    await l3.addAutor(a3);

    // 4. Insertar Préstamos Iniciales
    const fechaEsp1 = new Date();
    fechaEsp1.setDate(fechaEsp1.getDate() + 7);
    
    await Prestamo.create({ usuario_id: u1.id, libro_id: l1.id, fecha_devolucion_esp: fechaEsp1 });
    l1.copias_disponibles -= 1;
    await l1.save();

    await Prestamo.create({ usuario_id: u2.id, libro_id: l2.id, fecha_devolucion_esp: fechaEsp1 });
    l2.copias_disponibles -= 1;
    await l2.save();

    console.log("✔ Seed completado con éxito.");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error ejecutando el Seed:", error);
    process.exit(1);
  }
}

seed();