import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';

class Libro extends Model {}

Libro.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  titulo: { type: DataTypes.STRING, allowNull: false },
  isbn: { type: DataTypes.STRING, allowNull: false, unique: true },
  anio_publicacion: { type: DataTypes.INTEGER, allowNull: false },
  copias_disponibles: { 
    type: DataTypes.INTEGER, 
    allowNull: false,
    validate: {
      min: { args: [0], msg: 'El stock de copias no puede ser negativo.' }
    }
  },
  activo: { type: DataTypes.BOOLEAN, defaultValue: true }
}, { sequelize, modelName: 'Libro', tableName: 'libros', timestamps: false });

export default Libro;