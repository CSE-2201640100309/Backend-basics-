// yee file saare item specific route ko store kregi
const express = require('express')
const router = express.Router()



// define the home page route
router.get('/', (req,res)=>{
    res.send("Got a GET request")
    // res.sendFile('./dummy.html',{root:__dirname})
}).post('/items',(req,res)=>{   
    // res.send("Got a POST req")
    res.json({x:1,y:2,z:3})
})
//this is chaining

router.put('/items/:id',(req,res)=>{
    res.send("Got a PUT req")
})

router.delete('/items/:id',(req,res)=>{
    res.send("Got a DELETE Requests")
})

module.exports = router
