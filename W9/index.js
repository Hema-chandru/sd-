// import { createServer } from 'http'
// const server=createServer((req,res)=>{
//     res.writeHead(200,{'content-type':'text/plain'})
//     res.end('Hello World')
// })
// const port=3000
// server.listen(port,()=>{
//     console.log(`Server running at http://localhost:${port}/`)
// })

// const os=require('os')
// console.log('OS platform:',os.platform())
// console.log('OS architecture:',os.arch())
// console.log('Total memory:',os.totalmem())
// console.log('Free memory:',os.freemem())

// const path=require('path')
// const filePath='./bob.txt'
// console.log('File Name: ',path.basename(filePath))
// console.log('Directory Name: ',path.dirname(filePath))
// console.log('File Extension: ',path.extname(filePath))

const EventEMitter=require('events')
const eventEmitter=new EventEMitter()

eventEmitter.on('greet',(name)=>{
    console.log(`Hello, welcome to events ${name}`)
})

eventEmitter.emit('greet',"Bob")