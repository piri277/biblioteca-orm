import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';

class Prestamo extends Model {}

Prestamo.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  fecha_prestamo: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  fecha_devolucion_esp: { type: DataTypes.DATE, allowNull: false },
  fecha_devolucion_real: { type: DataTypes.DATE, allowNull: true }
}, { sequelize, modelName: 'Prestamo', tableName: 'prestamos', timestamps: false });

export default Prestamo;