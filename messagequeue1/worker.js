import 'dotenv/config'
import sql from './config/db.js'

const WORKER_ID = `worker-${Math.random().toString(36).substr(2, 9)}`
const POLLING_INTERVAL = 2000 // 2 seconds

console.log(`Starting worker: ${WORKER_ID}`)

async function getNextJob() {
  // Use a transaction to safely fetch and lock a job
  // SKIP LOCKED ensures multiple workers don't pick the same job
  const [job] = await sql`
    UPDATE job_queue
    SET 
        status = 'processing',
        locked_by = ${WORKER_ID},
        locked_at = NOW()
    WHERE id = (
        SELECT id
        FROM job_queue
        WHERE status = 'pending'
          AND run_at <= NOW()
        ORDER BY priority DESC, created_at ASC
        FOR UPDATE SKIP LOCKED
        LIMIT 1
    )
    RETURNING *
  `
  return job
}

async function processJob(job) {
  try {
    console.log(`[${job.id}] Processing ${job.job_type}...`)
    
    switch (job.job_type) {
      case 'email':
        await handleEmail(job.payload)
        break
      case 'notification':
        await handleNotification(job.payload)
        break
      case 'video_processing':
        await handleVideoProcessing(job.payload)
        break
      default:
        throw new Error(`Unknown job type: ${job.job_type}`)
    }

    await sql`
      UPDATE job_queue
      SET status = 'completed', updated_at = NOW()
      WHERE id = ${job.id}
    `
    console.log(`[${job.id}] Completed`)

  } catch (error) {
    console.error(`[${job.id}] Failed: ${error.message}`)
    
    // Simple retry logic
    const nextRetry = job.retry_count + 1
    const status = nextRetry >= job.max_retries ? 'failed' : 'pending'
    
    await sql`
      UPDATE job_queue
      SET 
          status = ${status},
          retry_count = ${nextRetry},
          updated_at = NOW(),
          -- exponential backoff if retrying
          run_at = ${status === 'pending' ? sql`NOW() + interval '1 minute' * ${Math.pow(2, nextRetry)}` : job.run_at}
      WHERE id = ${job.id}
    `
  }
}

// -- Handlers --

async function handleEmail(payload) {
  // Simulate email sending
  console.log(`   -> Sending email to ${payload.to}: ${payload.subject}`)
  await new Promise(resolve => setTimeout(resolve, 1000))
}

async function handleNotification(payload) {
  // Simulate notification
  console.log(`   -> Sending notification to User ${payload.userId}: ${payload.message}`)
  await new Promise(resolve => setTimeout(resolve, 1000))
}

async function handleVideoProcessing(payload) {
  // Simulate heavy processing
  console.log(`   -> Transcoding video ${payload.videoId} to ${payload.format}`)
  await new Promise(resolve => setTimeout(resolve, 2000))
}

// -- Main Loop --

async function start() {
  while (true) {
    try {
      const job = await getNextJob()
      
      if (job) {
        await processJob(job)
      } else {
        // No jobs, wait before polling again
        // console.log('No jobs found. Waiting...')
        await new Promise(resolve => setTimeout(resolve, POLLING_INTERVAL))
      }
    } catch (error) {
      console.error('Worker loop error:', error)
      await new Promise(resolve => setTimeout(resolve, 5000)) // Wait longer on error
    }
  }
}

start()
