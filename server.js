const express = require('express')
const morgan = require('morgan')
const cors = require('cors')
const mongoose = require('mongoose')
require ('dotenv').config()
const blogRoute = require('./routes/blog')

const app = express()

//connect cloud database
console.log(process.env.DATABASE);
mongoose.connect(process.env.DATABASE)
  .then(() => console.log('connect success'))
  .catch(err => console.log(err));

// middleware
app.use(express.json())
app.use(cors())
app.use(morgan('dev'))

//route
app.use('/api', blogRoute)


const port = process.env.PORT || 8080
const server = app.listen(port, () => console.log(`start server on port ${port}`))

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`Port ${port} is already in use. Stop the process using it or set a different PORT environment variable.`)
        process.exit(1)
    } else {
        console.error(err)
        process.exit(1)
    }
})