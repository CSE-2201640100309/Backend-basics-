const express = require('express')
const app = express()
const port = 3000

// app.get('/', (req, res) => {
//   res.send('Hello World!')
// })

//request ki kahani

//get req
// app.get('/', (req,res)=>{
//     // res.send("Got a GET request")
//     res.sendFile('./dummy.html',{root:__dirname})
// }).post('/items',(req,res)=>{   
//     // res.send("Got a POST req")
//     res.json({x:1,y:2,z:3})
// })
// //this is chaining

// app.put('/items/:id',(req,res)=>{
//     res.send("Got a PUT req")
// })

// app.delete('/items/:id',(req,res)=>{
//     res.send("Got a DELETE Requests")
// })


// import item ki router file
const item =require('./routes/item')
// load into application
app.use('/api',item);

// -> /api/ -> item home page
// -> /api/items -> item post page
// -> /api/items/id -> put/delete request


app.listen(port, () => {
  console.log(`Daring app listening on port ${port}`)
})
