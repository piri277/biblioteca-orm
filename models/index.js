import Autor from './Autor.js';
import Libro from './Libro.js';
import LibroAutor from './LibroAutor.js';
import Usuario from './Usuario.js';
import Prestamo from './Prestamo.js';

// Relación N:M (Libro <-> Autor)
Libro.belongsToMany(Autor, { through: LibroAutor, foreignKey: 'libro_id' });
Autor.belongsToMany(Libro, { through: LibroAutor, foreignKey: 'autor_id' });

// Relaciones N:1 (Prestamo pertenece a un Libro y a un Usuario)
Prestamo.belongsTo(Libro, { foreignKey: 'libro_id', as: 'libro' });
Libro.hasMany(Prestamo, { foreignKey: 'libro_id' });

Prestamo.belongsTo(Usuario, { foreignKey: 'usuario_id', as: 'usuario' });
Usuario.hasMany(Prestamo, { foreignKey: 'usuario_id' });

export { Autor, Libro, LibroAutor, Usuario, Prestamo };