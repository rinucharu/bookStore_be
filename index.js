// congig dotenv
require('dotenv').config()
const express =require('express')
const cors=require('cors')
const router = require('./routes')

// require db config
require('./config/dbConfig')


const server=express()
// third party , application-level
server.use(cors())

// middleware to parse json
server.use(express.json())

// 
server.use('/uploads',express.static('./uploads'))


// before going to router we must go throuhg json parser
server.use(router)



const PORT=3000 || process.env.PORT

server.listen(PORT,()=>{
  console.log("Server is successfully running in",PORT)
})