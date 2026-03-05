import express from 'express'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.js'
import { connectDB } from './config/db.js'

import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const PORT = process.env.PORT || 5000
const app = express()

// VERY IMPORTANT: body parser first
app.use(express.json())

// routes after middleware
app.use('/api/users', authRoutes)

connectDB()

app.listen(PORT, () => {
    console.log(`Server started at port: ${PORT}`)
})



// import express from 'express'
// import dotenv from 'dotenv'
// import authRoutes from './routes/auth.js'
// import { connectDB } from './config/db.js';
// dotenv.config()

// const PORT = process.env.PORT || 5000;
// const app = express()

// app.use('/api/users', authRoutes)

// app.use(express.json());

// connectDB();

// app.listen(PORT, ()=>{
//     console.log(`Server started at port: ${PORT} `)
// })