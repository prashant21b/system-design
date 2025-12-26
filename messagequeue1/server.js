import 'dotenv/config'
import express from 'express'
import sql from './config/db.js'    


const app = express()

app.get('/', (req, res) => {
  res.send('Hello World!')
})      



app.listen(3000, () => {
  console.log('Server started on port 3000')
})