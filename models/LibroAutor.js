import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';

class LibroAutor extends Model {}

LibroAutor.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true }
}, { sequelize, modelName: 'LibroAutor', tableName: 'libro_autores', timestamps: false });

export default LibroAutor;