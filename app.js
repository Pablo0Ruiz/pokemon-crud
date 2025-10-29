const express = require('express')
const app = express()
const {connectDb} = require('./config/connecDb')
const swaggerUi = require('swagger-ui-express')
const swaggerSpecs = require('./docs/swagger')





const db = connectDb()


app.use(express.json())
app.use("/api-docs",
    
    swaggerUi.serve,
    
    swaggerUi.setup(swaggerSpecs)
    
)
app.use('/api',require('./routes'));

const port = process.env.PORT || 3000;
let server = null;
if (process.env.NODE_ENV !== 'test') {
  server = app.listen(port, () => {
    console.log('servidor escuchando en el puerto'+port)
  })
}

module.exports = app;
module.exports.server = server;