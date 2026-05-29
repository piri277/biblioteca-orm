import { Sequelize } from 'sequelize';

// Usamos SQLite en memoria o archivo local para facilitar el entorno de desarrollo
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './biblioteca.sqlite',
  logging: false // Cambiar a console.log para auditar las queries SQL generadas
});

export default sequelize;