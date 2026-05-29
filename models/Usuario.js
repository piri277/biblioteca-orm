import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';

class Usuario extends Model {}

Usuario.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
  activo: { type: DataTypes.BOOLEAN, defaultValue: true }
}, { sequelize, modelName: 'Usuario', tableName: 'usuarios', timestamps: false });

export default Usuario;