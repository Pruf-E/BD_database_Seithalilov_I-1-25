require('dotenv').config();
const { Sequelize } = require('sequelize');
const env = process.env;
module.exports = new Sequelize(env.POSTGRES_DB, env.POSTGRES_USER, env.POSTGRES_PASSWORD, {
  host: env.DB_HOST, port: Number(env.DB_PORT), dialect: 'postgres', logging: false,
  define: { underscored: true, freezeTableName: true, timestamps: false }
});
