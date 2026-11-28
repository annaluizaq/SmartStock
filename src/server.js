require('dotenv').config();
const app = require('./app');
const db = require('./config/database');

const PORT = process.env.PORT || 3000;

db.query('SELECT NOW()')
  .then(() => {
    console.log('Conexão com PostgreSQL estabelecida.');
    app.listen(PORT, () => console.log(`SmartStock rodando em http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('Não foi possível conectar ao PostgreSQL:', err.message);
    process.exit(1);
  });