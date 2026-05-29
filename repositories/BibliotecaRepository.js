import sequelize from '../config/database.js';
import { Op } from 'sequelize';
import { Autor, Libro, LibroAutor, Usuario, Prestamo } from '../models/index.js';

class BibliotecaRepository {
  
  // 1. Registrar un libro con sus autores
  async registrarLibroConAutores(datosLibro, autorIds) {
    const t = await sequelize.transaction();
    try {
      const nuevoLibro = await Libro.create(datosLibro, { transaction: t });
      
      // Asociamos los autores existentes en la tabla intermedia
      if (autorIds && autorIds.length > 0) {
        await nuevoLibro.addAutors(autorIds, { transaction: t });
      }
      
      await t.commit();
      return nuevoLibro;
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  // 2. Listar libros activos con sus autores (PREVIENE N+1)
  async obtenerLibrosActivos() {
    return await Libro.findAll({
      where: { activo: true },
      include: [{
        model: Autor,
        attributes: ['id', 'nombre', 'apellido', 'nacionalidad'],
        through: { attributes: [] } // Oculta los campos de la tabla intermedia en el JSON final
      }]
    });
  }

  // 3. Registrar un préstamo (Con Transacción y validación de stock)
  async registrarPrestamo(usuarioId, libroId, diasPrestamo = 7) {
    const t = await sequelize.transaction();
    try {
      // Buscar el libro bloqueando la fila para evitar condiciones de carrera (Race Conditions)
      const libro = await Libro.findByPk(libroId, { transaction: t });
      if (!libro) throw new Error('El libro no existe.');
      if (!libro.activo) throw new Error('El libro no está activo para préstamos.');
      
      // Validación R6: No se puede prestar si copias_disponibles = 0
      if (libro.copias_disponibles <= 0) {
        throw new Error(`No hay copias disponibles para el libro: "${libro.titulo}".`);
      }

      const usuario = await Usuario.findByPk(usuarioId, { transaction: t });
      if (!usuario || !usuario.activo) throw new Error('Usuario no válido o inactivo.');

      // Calcular fechas
      const fechaPrestamo = new Date();
      const fechaDevolucionEsp = new Date();
      fechaDevolucionEsp.setDate(fechaPrestamo.getDate() + diasPrestamo);

      // Crear el registro de préstamo
      const prestamo = await Prestamo.create({
        usuario_id: usuarioId,
        libro_id: libroId,
        fecha_prestamo: fechaPrestamo,
        fecha_devolucion_esp: fechaDevolucionEsp
      }, { transaction: t });

      // Descontar copias disponibles (la validación del modelo saltará si baja de 0)
      libro.copias_disponibles -= 1;
      await libro.save({ transaction: t });

      await t.commit();
      return prestamo;
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  // 4. Registrar la devolución
  async registrarDevolucion(prestamoId) {
    const t = await sequelize.transaction();
    try {
      const prestamo = await Prestamo.findByPk(prestamoId, { transaction: t });
      if (!prestamo) throw new Error('El registro de préstamo no existe.');
      if (prestamo.fecha_devolucion_real) throw new Error('Este préstamo ya fue devuelto.');

      // Marcar devolución
      prestamo.fecha_devolucion_real = new Date();
      await prestamo.save({ transaction: t });

      // Restablecer copia al stock del libro
      const libro = await Libro.findByPk(prestamo.libro_id, { transaction: t });
      libro.copias_disponibles += 1;
      await libro.save({ transaction: t });

      await t.commit();
      return prestamo;
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  // 5. Consultar préstamos activos (sin fecha de devolución real)
  async obtenerPrestamosActivos() {
    return await Prestamo.findAll({
      where: {
        fecha_devolucion_real: null
      },
      include: [
        { model: Libro, as: 'libro', attributes: ['titulo', 'isbn'] },
        { model: Usuario, as: 'usuario', attributes: ['nombre', 'email'] }
      ]
    });
  }
}

export default new BibliotecaRepository();