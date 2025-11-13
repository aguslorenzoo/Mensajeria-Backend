import dotenv from 'dotenv'

dotenv.config()

const ENVIRONMENT = {
    PORT: process.env.PORT,
    MONGO_DB_CONNECTION_STRING: process.env.MONGO_DB_CONNECTION_STRING
}


export default ENVIRONMENT