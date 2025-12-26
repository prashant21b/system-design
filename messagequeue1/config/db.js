import postgres from 'postgres'

const sql = postgres({
  host: process.env.POSTGRES_DB_HOST,
  port: process.env.POSTGRES_DB_PORT,
  database: process.env.POSTGRES_DB_DATABASE,
  username: process.env.POSTGRES_DB_USER,
  password: process.env.POSTGRES_DB_PASSWORD,
  max: process.env.POSTGRES_DB_MAX_CONNECTIONS,
})

export default sql
