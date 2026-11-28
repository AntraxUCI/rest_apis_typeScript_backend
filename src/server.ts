import express from 'express'
import colors from 'colors'
import cors, {CorsOptions} from 'cors'
import morgan from 'morgan'
import swaggerUi from 'swagger-ui-express'
import swaggerSpec, { swaggerUiOptions } from './config/swagger'
import router from './router'
import db from './config/db'

//Conectando a base de datos
export async function conectDB() {
    

   try{
       await db.authenticate()
       db.sync()
      console.log(colors.magenta('Conexion existosa a la BD'))
    } catch(error){
        console.log(error)
        console.log(colors.red.bold('Hubo un error al conectar a la BD'))
    }
}


conectDB()
//Instancia de express
const server = express()
//Permitir conexiones
const corsOptions : CorsOptions = {

    origin : function(origin, callback){

        console.log('Origin:', origin)
        console.log('FRONTEND_URL:', process.env.FRONTEND_URL)
        if(origin === process.env.FRONTEND_URL){
            callback(null, true)
        }else{
            callback(new Error('Error de CORS'))
        }
    }
}
server.use(cors(corsOptions))

//Leer datos de formularios

server.use(express.json())

server.use(morgan('dev'))

server.use('/api/products', router)

//Docs
server.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions))


export default server