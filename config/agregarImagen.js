import pool from './conexion.js'

// Muestra las columnas que tiene la tabla ahora
const [columnas] = await pool.query('DESCRIBE productos')
const nombres = columnas.map(c => c.Field)
console.log('Columnas actuales:', nombres)

// Agrega la columna imagen solo si no existe
if (!nombres.includes('imagen')) {
    await pool.query('ALTER TABLE productos ADD COLUMN imagen VARCHAR(255) NULL')
    console.log('Columna imagen agregada')
} else {
    console.log('La columna imagen ya existe')
}

process.exit()