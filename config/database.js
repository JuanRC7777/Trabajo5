const { Sequelize } = require("sequelize");
const sequelize = new Sequelize(
"biblioteca", // Base de datos
"postgres", // Usuario
"123456", // Contraseña
{
host: "127.0.0.1",
port: 5433,
dialect: "postgres",
logging: false
}
);
module.exports = sequelize;