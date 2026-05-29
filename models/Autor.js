import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';

class Autor extends Model {}

Autor.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING, allowNull: false },
  apellido: { type: DataTypes.STRING, allowNull: false },
  nacionalidad: { type: DataTypes.STRING, allowNull: false }
}, { sequelize, modelName: 'Autor', tableName: 'autores', timestamps: false });

export default Autor;