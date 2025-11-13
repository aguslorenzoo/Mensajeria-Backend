import connectToMongoDB from "./config/configMongoDB.config.js";
import express from 'express'

connectToMongoDB()

const app = express()

app.get(
    '/test',
    (request, response) => {
        response.send('<h1>Hola<h1/>')
    }
)

const PORT = 8080

app.listen(PORT, () =>{
    console.log(`Tu servidor se esta ejecutando correctamente en el puerto ${PORT}`)
})

// hola como estas