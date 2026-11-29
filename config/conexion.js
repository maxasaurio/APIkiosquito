import 'dotenv/config'   // carga las variables del archivo .env en process.env
import mysql from 'mysql2/promise'

const pool = mysql.createPool({
        host: process.env.MYSQL_ADDON_HOST || 'localhost',
        user: process.env.MYSQL_ADDON_USER || 'root',
        password: process.env.MYSQL_ADDON_PASSWORD || '',
        database: process.env.MYSQL_ADDON_DB || 'crud',
        port: process.env.MYSQL_ADDON_PORT || 3306,

        connectionLimit: 2
})

pool.getConnection()
.then(connection => {
    console.log('conectados :D')
    connection.release() //libera la conexion
})
.catch(error => {
    console.log('error de conexion', error)
})

export default pool
