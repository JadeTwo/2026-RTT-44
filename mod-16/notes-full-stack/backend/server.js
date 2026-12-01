import 'dotenv/config'

import express from 'express'

import './config/connection.js'

import noteRoutes from './routes/noteRoutes.js'
import userRoutes from './routes/userRoutes.js'

// bring in cors
import cors from 'cors'

const app = express();
const PORT = process.env.PORT || 3001;
 
// configure cors as a middleware
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json());

app.get('/test', (req, res) => {
    res.json('Hello World! (from Server)')
})
 
app.use('/api/notes', noteRoutes);
app.use('/api/users', userRoutes);
 
app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));