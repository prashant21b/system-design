import 'dotenv/config'
import sql from './config/db.js'

async function setup() {
  try {
    console.log('Creating table...')
    // await sql`
    //   CREATE TABLE IF NOT EXISTS job_queue (
    //       id BIGSERIAL PRIMARY KEY,
    //       job_type VARCHAR(100) NOT NULL,
    //       payload JSONB NOT NULL,
    //       status VARCHAR(20) NOT NULL DEFAULT 'pending',
    //       priority INT DEFAULT 0,
    //       retry_count INT DEFAULT 0,
    //       max_retries INT DEFAULT 3,
    //       locked_by VARCHAR(100),
    //       locked_at TIMESTAMP,
    //       run_at TIMESTAMP DEFAULT NOW(),
    //       created_at TIMESTAMP DEFAULT NOW(),
    //       updated_at TIMESTAMP DEFAULT NOW()
    //   );
    // `
    // console.log('Table created successfully.')

    // console.log('Inserting data...')
    await sql`
      INSERT INTO job_queue (job_type, payload, status) VALUES
      ('email', '{"to":"user1@example.com","subject":"Welcome"}', 'pending'),
      ('email', '{"to":"user2@example.com","subject":"Invoice"}', 'pending'),
      ('email', '{"to":"user3@example.com","subject":"Password Reset"}', 'pending'),
      ('email', '{"to":"user4@example.com","subject":"Account Activated"}', 'pending'),
      ('email', '{"to":"user5@example.com","subject":"Subscription Update"}', 'pending'),
      ('email', '{"to":"user6@example.com","subject":"OTP Verification"}', 'pending'),
      ('email', '{"to":"user7@example.com","subject":"Weekly Report"}', 'pending'),
      ('email', '{"to":"user8@example.com","subject":"Security Alert"}', 'pending'),
      ('email', '{"to":"user9@example.com","subject":"Payment Failed"}', 'pending'),
      ('email', '{"to":"user10@example.com","subject":"Payment Success"}', 'pending'),
      ('email', '{"to":"user11@example.com","subject":"Reminder"}', 'pending'),
      ('email', '{"to":"user12@example.com","subject":"Plan Expiry"}', 'pending'),
      ('email', '{"to":"user13@example.com","subject":"New Device Login"}', 'pending'),
      ('email', '{"to":"user14@example.com","subject":"Offer"}', 'pending'),
      ('email', '{"to":"user15@example.com","subject":"Welcome Back"}', 'pending'),
      ('email', '{"to":"user16@example.com","subject":"Invoice Generated"}', 'pending'),
      ('email', '{"to":"user17@example.com","subject":"Password Changed"}', 'pending'),
      ('email', '{"to":"user18@example.com","subject":"Monthly Summary"}', 'pending'),
      ('email', '{"to":"user19@example.com","subject":"Email Verified"}', 'pending'),
      ('email', '{"to":"user20@example.com","subject":"Support Update"}', 'pending'),
      ('notification', '{"userId":1,"message":"New Login"}', 'pending'),
      ('notification', '{"userId":2,"message":"Payment Received"}', 'pending'),
      ('notification', '{"userId":3,"message":"Password Changed"}', 'pending'),
      ('notification', '{"userId":4,"message":"Profile Updated"}', 'pending'),
      ('notification', '{"userId":5,"message":"New Device Detected"}', 'pending'),
      ('notification', '{"userId":6,"message":"Subscription Renewed"}', 'pending'),
      ('notification', '{"userId":7,"message":"Order Shipped"}', 'pending'),
      ('notification', '{"userId":8,"message":"Order Delivered"}', 'pending'),
      ('notification', '{"userId":9,"message":"Payment Failed"}', 'pending'),
      ('notification', '{"userId":10,"message":"Refund Initiated"}', 'pending'),
      ('notification', '{"userId":11,"message":"Weekly Summary"}', 'pending'),
      ('notification', '{"userId":12,"message":"New Comment"}', 'pending'),
      ('notification', '{"userId":13,"message":"New Like"}', 'pending'),
      ('notification', '{"userId":14,"message":"Security Alert"}', 'pending'),
      ('notification', '{"userId":15,"message":"Session Expired"}', 'pending'),
      ('notification', '{"userId":16,"message":"New Message"}', 'pending'),
      ('notification', '{"userId":17,"message":"Mentioned in Comment"}', 'pending'),
      ('notification', '{"userId":18,"message":"Task Assigned"}', 'pending'),
      ('notification', '{"userId":19,"message":"Milestone Reached"}', 'pending'),
      ('notification', '{"userId":20,"message":"Daily Reminder"}', 'pending'),
      ('video_processing', '{"videoId":101,"format":"mp4"}', 'pending'),
      ('video_processing', '{"videoId":102,"format":"mp4"}', 'pending'),
      ('video_processing', '{"videoId":103,"format":"mp4"}', 'pending'),
      ('video_processing', '{"videoId":104,"format":"mp4"}', 'pending'),
      ('video_processing', '{"videoId":105,"format":"mp4"}', 'pending'),
      ('video_processing', '{"videoId":106,"format":"mp4"}', 'pending'),
      ('video_processing', '{"videoId":107,"format":"mp4"}', 'pending'),
      ('video_processing', '{"videoId":108,"format":"mp4"}', 'pending'),
      ('video_processing', '{"videoId":109,"format":"mp4"}', 'pending'),
      ('video_processing', '{"videoId":110,"format":"mp4"}', 'pending')
    `


    const result = await sql`SELECT * FROM job_queue`
    console.log('Current data in job_queue:', result)

    process.exit(0)
  } catch (err) {
    console.error('Error setting up database:', err)
    process.exit(1)
  }
}

setup()
