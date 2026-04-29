const { Sequelize } = require('sequelize')

const {
  DB_ADAPTOR,
  DB_USER,
  DB_PASS,
  DB_HOST,
  DB_PORT,
  DB_DATABASE
} = process.env

const URI = `${DB_ADAPTOR}://${DB_USER}:${DB_PASS}@${DB_HOST}:${DB_PORT}/${DB_DATABASE}`

const connection = new Sequelize(URI, {
  logging: false
})

connection.authenticate()
  .then(() => {
    console.log('Banco conectado com sucesso')
  })
  .catch((error) => {
    console.error('Erro ao conectar no banco:')
    console.error(error.message)
  })

module.exports = connection