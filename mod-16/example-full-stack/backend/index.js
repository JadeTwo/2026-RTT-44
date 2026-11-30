// configure our environment variables
import 'dotenv/config'

import express from 'express'

// bring in cors (Cross Origin Resource Sharing package)
import cors from 'cors'

const app = express()

const port = process.env.PORT || 5000;

// define our origins
const corsOptions = {
    origin: process.env.ORIGIN
}

// configure cors (allow all origins)
app.use(cors(corsOptions));

app.get('/', (req, res) => {
    res.json('Hello World! (from Server)')
})

app.listen(port, () => {
    console.log('Server running on port: ' + port)
})