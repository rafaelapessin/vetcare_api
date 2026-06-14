const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME || 'vetcare_api',
  process.env.DB_USER || 'avaliacao_fullstack',
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 3306,
    dialect: process.env.DB_DIALECT || 'mysql'
  }
);

sequelize.authenticate().then(() => {
  console.log('Conexão com banco de dados estabelecida com sucesso.');
}).catch((error) => {
  console.error('Erro ao se conectar ao banco de dados: ', error);
});

module.exports = sequelize;
