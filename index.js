require('dotenv').config()

const express = require('express')
const app = express()

const db = require('./src/config/database')
const routes = require('./src/config/routes')

app.use(express.json())

routes(app) 

db.sync()
  .then(() => {
    app.listen(3000, () => {
      console.log('Servidor rodando na porta 3000')
    })
  })
  .catch((error) => {
    console.error('Erro ao iniciar servidor:')
    console.error(error)
  })