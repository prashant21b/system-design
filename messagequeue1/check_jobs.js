import 'dotenv/config'
import sql from './config/db.js'

async function checkStatus() {
  const result = await sql`SELECT id, job_type, status, retry_count FROM job_queue ORDER BY id`
  console.log(result)
  process.exit(0)
}
checkStatus()
